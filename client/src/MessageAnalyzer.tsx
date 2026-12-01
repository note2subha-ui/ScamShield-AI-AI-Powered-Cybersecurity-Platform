import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FileImage,
  LoaderCircle,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  analyzeMessage,
  type LocalMessageAnalysis,
  type MessageRisk,
} from "@scamshield/shared";
import HistorySaveAction from "./HistorySaveAction";
import type { TranslationKey } from "./i18n";

type Props = {
  t: (key: TranslationKey) => string;
};

type AIResult = {
  risk: MessageRisk;
  explanation: string;
  nextSteps: string[];
};

const acceptedImageTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);
const maximumImageSize = 5 * 1024 * 1024;

export default function MessageAnalyzer({ t }: Props) {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [localResult, setLocalResult] = useState<LocalMessageAnalysis | null>(
    null,
  );
  const [consent, setConsent] = useState(false);
  const [aiResult, setAiResult] = useState<AIResult | null>(null);
  const [aiStatus, setAiStatus] = useState<
    "idle" | "loading" | "unavailable" | "failed"
  >("idle");
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState<string>();
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    },
    [imagePreview],
  );

  const analyzeLocally = () => {
    setAiResult(null);
    setAiStatus("idle");
    setError("");
    if (message.trim().length < 8) {
      setError(t("shortMessage"));
      setLocalResult(null);
      return;
    }
    setLocalResult(analyzeMessage(message));
  };

  const handleImageChange = (file: File | undefined) => {
    if (imageInputRef.current) imageInputRef.current.value = "";
    setError("");
    setAiResult(null);
    setAiStatus("idle");
    setConsent(false);
    setImage(null);
    setImagePreview(undefined);
    if (!file) return;
    if (!acceptedImageTypes.has(file.type)) {
      setError(t("invalidImage"));
      return;
    }
    if (file.size > maximumImageSize) {
      setError(t("imageTooLarge"));
      return;
    }
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const requestAI = async () => {
    setError("");
    setAiResult(null);
    if (!consent) return;
    if (!message.trim() && !image) {
      setError(t("noContent"));
      return;
    }
    if (message.trim() && image) {
      setError(t("chooseOne"));
      return;
    }
    setAiStatus("loading");
    try {
      const response = image
        ? await fetch("/api/analyze/screenshot", {
            method: "POST",
            headers: {
              "Content-Type": image.type,
              "X-Analysis-Consent": "true",
            },
            body: image,
          })
        : await fetch("/api/analyze/message", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message, consent: true }),
          });
      const data: unknown = await response.json();
      if (!response.ok) {
        const apiError = getApiError(data);
        if (apiError.code === "AI_UNAVAILABLE") {
          setAiStatus("unavailable");
        } else if (response.status === 413) {
          setError(t("imageTooLarge"));
          setAiStatus("idle");
        } else if (response.status === 415) {
          setError(t("invalidImage"));
          setAiStatus("idle");
        } else {
          setAiStatus("failed");
        }
        return;
      }
      const result = parseAIResult(data);
      if (!result) {
        setAiStatus("failed");
        return;
      }
      setAiResult(result);
      setAiStatus("idle");
    } catch {
      setAiStatus("failed");
    }
  };

  return (
    <section aria-labelledby="analyzer-heading" className="analyzer-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("localOnly")}
          </div>
          <h1 id="analyzer-heading">{t("message")}</h1>
          <p>{t("analyzerIntro")}</p>
        </div>
        <span className="analyzer-shield" aria-hidden="true">
          <ShieldCheck size={25} />
        </span>
      </div>

      <div className="analyzer-grid">
        <div className="analyzer-card">
          <label className="analyzer-label" htmlFor="message-content">
            {t("textLabel")}
          </label>
          <textarea
            id="message-content"
            maxLength={2000}
            onChange={(event) => {
              setMessage(event.currentTarget.value);
              setLocalResult(null);
              setAiResult(null);
              setAiStatus("idle");
              setConsent(false);
              setError("");
            }}
            placeholder={t("messagePlaceholder")}
            rows={8}
            value={message}
          />
          <div className="character-count">{message.length}/2000</div>

          <div className="screenshot-input">
            <div className="analyzer-label">{t("screenshotLabel")}</div>
            <p>{t("screenshotHelp")}</p>
            <label className="file-picker">
              <FileImage aria-hidden="true" size={16} />
              {t("chooseImage")}
              <input
                accept="image/png,image/jpeg,image/webp,image/gif"
                aria-label={t("chooseImage")}
                onChange={(event) =>
                  handleImageChange(event.currentTarget.files?.[0])
                }
                ref={imageInputRef}
                type="file"
              />
            </label>
            {image && imagePreview && (
              <div className="image-preview">
                <img alt={image.name} src={imagePreview} />
                <span>{image.name}</span>
                <button
                  aria-label={t("removeImage")}
                  className="icon-button"
                  onClick={() => handleImageChange(undefined)}
                  type="button"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )}
          </div>

          {error && (
            <p className="analyzer-error" role="alert">
              <AlertTriangle aria-hidden="true" size={15} />
              {error}
            </p>
          )}

          <button
            className="button-primary analyzer-local-button"
            disabled={message.trim().length < 8}
            onClick={analyzeLocally}
            type="button"
          >
            <ShieldCheck aria-hidden="true" size={16} />
            {t("localAnalysis")}
          </button>

          <div className="consent-box">
            <label>
              <input
                checked={consent}
                onChange={(event) => setConsent(event.currentTarget.checked)}
                type="checkbox"
              />
              <span>{t("consentLabel")}</span>
            </label>
            <p>{t("consentDetails")}</p>
            <button
              className="button-secondary"
              disabled={!consent || aiStatus === "loading"}
              onClick={requestAI}
              type="button"
            >
              {aiStatus === "loading" ? (
                <LoaderCircle aria-hidden="true" className="spin" size={16} />
              ) : null}
              {aiStatus === "loading" ? t("aiLoading") : t("requestAi")}
            </button>
          </div>
        </div>

        <div aria-live="polite" className="analysis-results">
          {localResult ? (
            <LocalResults result={localResult} t={t} />
          ) : (
            <div className="empty-results">
              <ShieldCheck aria-hidden="true" size={25} />
              <strong>{t("localResults")}</strong>
              <p>{t("analyzerIntro")}</p>
            </div>
          )}
          {aiStatus === "unavailable" && (
            <p className="ai-status ai-status-warning" role="status">
              {t("aiUnavailable")}
            </p>
          )}
          {aiStatus === "failed" && (
            <p className="ai-status ai-status-warning" role="alert">
              {t("aiFailed")}
            </p>
          )}
          {aiResult && <AIResults result={aiResult} t={t} />}
        </div>
      </div>
    </section>
  );
}

function LocalResults({
  result,
  t,
}: {
  result: LocalMessageAnalysis;
  t: Props["t"];
}) {
  return (
    <section className={`result-card risk-${result.risk}`}>
      <div className="result-card-heading">
        <span className="result-icon">
          {result.risk === "low" ? (
            <CheckCircle2 aria-hidden="true" size={19} />
          ) : (
            <AlertTriangle aria-hidden="true" size={19} />
          )}
        </span>
        <div>
          <span className="result-source">{t("localOnly")}</span>
          <h2>{t(riskTranslationKey(result.risk))}</h2>
        </div>
      </div>
      {result.indicators.length > 0 ? (
        <div className="indicator-list">
          <h3>{t("indicators")}</h3>
          {result.indicators.map((indicator, index) => (
            <div className="indicator-item" key={`${indicator.id}-${index}`}>
              <strong>{t(indicatorTranslationKey(indicator.id))}</strong>
              <span>
                {t("evidenceLabel")}: “{indicator.evidence}”
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="result-no-indicators">{t("noIndicators")}</p>
      )}
      <p className="result-disclaimer">{t("resultDisclaimer")}</p>
      <HistorySaveAction
        findings={result.indicators.map((indicator) => indicator.id)}
        module="message"
        risk={result.risk}
        t={t}
      />
    </section>
  );
}

function AIResults({ result, t }: { result: AIResult; t: Props["t"] }) {
  return (
    <section className="result-card ai-result">
      <div className="result-card-heading">
        <span className="result-icon">
          <CheckCircle2 aria-hidden="true" size={19} />
        </span>
        <div>
          <span className="result-source">{t("aiResults")}</span>
          <h2>{t(riskTranslationKey(result.risk))}</h2>
        </div>
      </div>
      <h3>{t("aiExplanation")}</h3>
      <p className="ai-explanation">{result.explanation}</p>
      {result.nextSteps.length > 0 && (
        <>
          <h3>{t("nextSteps")}</h3>
          <ul className="next-steps">
            {result.nextSteps.map((step, index) => (
              <li key={`${index}-${step}`}>{step}</li>
            ))}
          </ul>
        </>
      )}
      <p className="result-disclaimer">{t("aiRiskNote")}</p>
    </section>
  );
}

function riskTranslationKey(risk: MessageRisk): TranslationKey {
  switch (risk) {
    case "high":
      return "riskHigh";
    case "medium":
      return "riskMedium";
    case "low":
      return "riskLow";
    case "inconclusive":
      return "riskInconclusive";
  }
}

function indicatorTranslationKey(id: string): TranslationKey {
  const labels: Record<string, TranslationKey> = {
    urgency: "urgencyIndicator",
    sensitive_request: "sensitiveIndicator",
    payment_request: "paymentIndicator",
    reward_offer: "rewardIndicator",
    link_present: "linkIndicator",
    impersonation: "impersonationIndicator",
  };
  return labels[id] ?? "indicators";
}

function getApiError(data: unknown): { code?: string } {
  if (typeof data !== "object" || data === null || !("code" in data)) return {};
  return typeof data.code === "string" ? { code: data.code } : {};
}

function parseAIResult(data: unknown): AIResult | null {
  if (!isRecord(data) || !isRecord(data.ai)) {
    return null;
  }
  const candidate = data.ai;
  const risk = candidate.risk;
  const explanation = candidate.explanation;
  const nextSteps = candidate.nextSteps;
  if (
    !isMessageRisk(risk) ||
    typeof explanation !== "string" ||
    !Array.isArray(nextSteps) ||
    !nextSteps.every((step) => typeof step === "string")
  ) {
    return null;
  }
  return { risk, explanation, nextSteps };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isMessageRisk(value: unknown): value is MessageRisk {
  return (
    value === "high" ||
    value === "medium" ||
    value === "low" ||
    value === "inconclusive"
  );
}
