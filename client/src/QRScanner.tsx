import { useState, type ChangeEvent } from "react";
import { AlertTriangle, QrCode, ShieldCheck } from "lucide-react";
import {
  inspectQRContent,
  type QRContentInfo,
  type QRContentType,
} from "@scamshield/shared";
import { URLResults } from "./URLAnalyzer";
import HistorySaveAction from "./HistorySaveAction";
import { QRScanError, decodeQRFile } from "./qr-decoder";
import type { TranslationKey } from "./i18n";

type Props = {
  t: (key: TranslationKey) => string;
};

const errorLabels: Record<string, TranslationKey> = {
  invalid_type: "qrInvalidType",
  too_large: "qrTooLarge",
  invalid_image: "qrInvalidImage",
  too_many_pixels: "qrImageDimensions",
  decode_failed: "qrDecodeFailed",
};

const typeLabels: Record<QRContentType, TranslationKey> = {
  url: "qrTypeURL",
  payment: "qrTypePayment",
  text: "qrTypeText",
  contact: "qrTypeContact",
  wifi: "qrTypeWifi",
  unsupported: "qrTypeUnsupported",
};

export default function QRScanner({ t }: Props) {
  const [results, setResults] = useState<QRContentInfo[]>([]);
  const [error, setError] = useState<TranslationKey | null>(null);
  const [busy, setBusy] = useState(false);

  const scanFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    setBusy(true);
    setError(null);
    setResults([]);
    try {
      const contents = await decodeQRFile(file);
      if (contents.length === 0) {
        setError("qrNoCode");
      } else {
        setResults(contents.map(inspectQRContent));
      }
    } catch (caught) {
      const code =
        caught instanceof QRScanError ? caught.code : "decode_failed";
      setError(errorLabels[code] ?? "qrDecodeFailed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="qr-scanner-heading" className="analyzer-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("localOnly")}
          </div>
          <h1 id="qr-scanner-heading">{t("qr")}</h1>
          <p>{t("qrIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <QrCode size={25} />
        </span>
      </div>

      <div className="qr-layout">
        <div className="analyzer-card">
          <label className="analyzer-label" htmlFor="qr-image">
            {t("qrUploadLabel")}
          </label>
          <p className="qr-upload-help">{t("qrUploadHelp")}</p>
          <label
            className={`file-picker ${busy ? "file-picker-disabled" : ""}`}
          >
            <QrCode aria-hidden="true" size={15} />
            {t(busy ? "qrDecoding" : "qrChooseImage")}
            <input
              accept="image/png,image/jpeg,image/webp,image/gif"
              aria-label={t("qrUploadLabel")}
              disabled={busy}
              id="qr-image"
              onChange={scanFile}
              type="file"
            />
          </label>
          {error && (
            <p className="analyzer-error" role="alert">
              <AlertTriangle aria-hidden="true" size={15} />
              {t(error)}
            </p>
          )}
          <p className="url-safety-note">
            <ShieldCheck aria-hidden="true" size={14} />
            {t("qrLocalNote")}
          </p>
        </div>

        <div aria-live="polite" className="qr-results">
          {busy ? (
            <div className="empty-results">
              <QrCode aria-hidden="true" size={25} />
              <strong>{t("qrDecoding")}</strong>
            </div>
          ) : results.length > 0 ? (
            <>
              {results.length > 1 && (
                <h2 className="qr-results-heading">
                  {t("qrMultipleResults").replace(
                    "{count}",
                    String(results.length),
                  )}
                </h2>
              )}
              {results.map((result, index) => (
                <QRResult
                  index={index}
                  key={`${result.type}-${index}`}
                  result={result}
                  t={t}
                />
              ))}
              <HistorySaveAction
                findings={results.map((result) => result.type)}
                module="qr"
                risk="reviewed"
                t={t}
              />
            </>
          ) : (
            <div className="empty-results">
              <QrCode aria-hidden="true" size={25} />
              <strong>{t("qrResultTitle")}</strong>
              <p>{t("qrNoResult")}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function QRResult({
  index,
  result,
  t,
}: {
  index: number;
  result: QRContentInfo;
  t: Props["t"];
}) {
  return (
    <article className="qr-result-card">
      <div className="qr-result-heading">
        <span className="qr-result-index">{index + 1}</span>
        <div>
          <span className="result-source">{t("qrDecodedContent")}</span>
          <h2>{t(typeLabels[result.type])}</h2>
        </div>
      </div>

      {result.type === "url" && result.urlAnalysis ? (
        <>
          <div className="qr-safe-content">
            <strong>{t("qrDisplayedContent")}</strong>
            <code dir="ltr">{result.safeDisplay}</code>
          </div>
          <p className="qr-redaction-note">{t("qrRedactionNote")}</p>
          <URLResults analysis={result.urlAnalysis} saveHistory={false} t={t} />
        </>
      ) : result.type === "payment" && result.payment ? (
        <PaymentDetails result={result} t={t} />
      ) : result.type === "wifi" ? (
        <>
          <pre className="qr-safe-content qr-pre">{result.safeDisplay}</pre>
          <p className="qr-safety-warning">{t("qrWifiSafety")}</p>
        </>
      ) : (
        <>
          <div className="qr-safe-content">
            <strong>{t("qrDisplayedContent")}</strong>
            <pre>{result.safeDisplay}</pre>
          </div>
          {result.type === "unsupported" && (
            <p className="qr-safety-warning">{t("qrUnsupportedSafety")}</p>
          )}
        </>
      )}
    </article>
  );
}

function PaymentDetails({
  result,
  t,
}: {
  result: QRContentInfo;
  t: Props["t"];
}) {
  const payment = result.payment;
  if (!payment) return null;
  const fields: Array<[TranslationKey, string | null]> = [
    ["qrPaymentScheme", payment.scheme.toUpperCase()],
    ["qrRecipientAddress", payment.recipientAddress],
    ["qrRecipientName", payment.recipientName],
    [
      "qrPaymentAmount",
      payment.amount
        ? `${payment.amount}${payment.currency ? ` ${payment.currency}` : ""}`
        : null,
    ],
  ];

  return (
    <>
      <dl className="qr-payment-details">
        {fields.map(([label, value]) =>
          value ? (
            <div key={label}>
              <dt>{t(label)}</dt>
              <dd dir="auto">{value}</dd>
            </div>
          ) : null,
        )}
      </dl>
      <p className="qr-safety-warning">{t("qrPaymentSafety")}</p>
    </>
  );
}
