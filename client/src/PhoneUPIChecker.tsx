import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import {
  analyzePhoneAndUPI,
  type PhoneUPIAnalysis,
  type PhoneUPIInputStatus,
} from "@scamshield/shared";
import HistorySaveAction from "./HistorySaveAction";
import type { TranslationKey } from "./i18n";

type Props = {
  t: (key: TranslationKey) => string;
};

type PhoneUPIFormValues = {
  phoneNumber: string;
  upiIdentifier: string;
  context: string;
};

const inputStatusLabels: Partial<Record<PhoneUPIInputStatus, TranslationKey>> =
  {
    empty: "phoneEmpty",
    too_long: "phoneTooLong",
  };

const messageIndicatorLabels: Record<string, TranslationKey> = {
  urgency: "urgencyIndicator",
  sensitive_request: "sensitiveIndicator",
  payment_request: "paymentIndicator",
  reward_offer: "rewardIndicator",
  link_present: "linkIndicator",
  impersonation: "impersonationIndicator",
};

export default function PhoneUPIChecker({ t }: Props) {
  const [values, setValues] = useState<PhoneUPIFormValues>({
    phoneNumber: "",
    upiIdentifier: "",
    context: "",
  });
  const [analysis, setAnalysis] = useState<PhoneUPIAnalysis | null>(null);

  const updateValue = (key: keyof PhoneUPIFormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setAnalysis(null);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnalysis(analyzePhoneAndUPI(values));
  };

  return (
    <section aria-labelledby="phone-checker-heading" className="analyzer-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("localOnly")}
          </div>
          <h1 id="phone-checker-heading">{t("phone")}</h1>
          <p>{t("phoneIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <Phone size={25} />
        </span>
      </div>

      <form className="analyzer-grid" onSubmit={submit}>
        <div className="analyzer-card phone-input-card">
          <label className="analyzer-label" htmlFor="phone-number">
            {t("phoneInputLabel")}
          </label>
          <input
            autoComplete="off"
            id="phone-number"
            inputMode="tel"
            maxLength={64}
            onChange={(event) =>
              updateValue("phoneNumber", event.currentTarget.value)
            }
            placeholder={t("phoneInputPlaceholder")}
            type="tel"
            value={values.phoneNumber}
          />

          <label className="analyzer-label phone-field-label" htmlFor="upi-id">
            {t("upiInputLabel")}
          </label>
          <input
            autoCapitalize="none"
            autoComplete="off"
            id="upi-id"
            maxLength={320}
            onChange={(event) =>
              updateValue("upiIdentifier", event.currentTarget.value)
            }
            placeholder={t("upiInputPlaceholder")}
            spellCheck={false}
            type="text"
            value={values.upiIdentifier}
          />

          <label
            className="analyzer-label phone-field-label"
            htmlFor="phone-context"
          >
            {t("contextInputLabel")}
          </label>
          <p className="phone-context-help">{t("phoneContextHelp")}</p>
          <textarea
            id="phone-context"
            maxLength={5_000}
            onChange={(event) =>
              updateValue("context", event.currentTarget.value)
            }
            placeholder={t("contextPlaceholder")}
            rows={5}
            value={values.context}
          />

          <button
            className="button-primary analyzer-local-button"
            type="submit"
          >
            <ShieldCheck aria-hidden="true" size={16} />
            {t("phoneAnalyze")}
          </button>
          <p className="url-safety-note">
            <ShieldCheck aria-hidden="true" size={14} />
            {t("phoneLocalNote")}
          </p>
        </div>

        <div aria-live="polite" className="analysis-results">
          {analysis ? (
            <PhoneResults analysis={analysis} t={t} />
          ) : (
            <div className="empty-results">
              <Phone aria-hidden="true" size={25} />
              <strong>{t("phoneResultsTitle")}</strong>
              <p>{t("phoneNoResult")}</p>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

function PhoneResults({
  analysis,
  t,
}: {
  analysis: PhoneUPIAnalysis;
  t: Props["t"];
}) {
  const riskKey =
    analysis.risk === "high"
      ? "riskHigh"
      : analysis.risk === "medium"
        ? "riskMedium"
        : analysis.risk === "low"
          ? "riskLow"
          : "riskInconclusive";
  const inputStatusKey = inputStatusLabels[analysis.inputStatus];
  if (analysis.inputStatus !== "ready") {
    return (
      <div>
        <p className="analyzer-error" role="alert">
          <AlertTriangle aria-hidden="true" size={15} />
          {inputStatusKey ? t(inputStatusKey) : t("phoneEmpty")}
        </p>
        <p className="result-disclaimer">{t("phoneIdentityDisclaimer")}</p>
      </div>
    );
  }

  return (
    <section className={`result-card risk-${analysis.risk}`}>
      <div className="result-card-heading">
        <span className="result-icon">
          {analysis.risk === "low" ? (
            <CheckCircle2 aria-hidden="true" size={19} />
          ) : (
            <AlertTriangle aria-hidden="true" size={19} />
          )}
        </span>
        <div>
          <span className="result-source">{t("phoneResultsTitle")}</span>
          <h2>{t(riskKey)}</h2>
        </div>
      </div>

      {analysis.phoneStatus && (
        <div className="identifier-check">
          <strong>{t("phoneFormatHeading")}</strong>
          <p>
            {t(
              analysis.phoneStatus === "format_consistent"
                ? "phoneFormatConsistent"
                : analysis.phoneStatus === "country_code_missing"
                  ? "phoneCountryCodeMissing"
                  : "phoneFormatInvalid",
            )}
          </p>
        </div>
      )}

      {analysis.upiStatus && (
        <div className="identifier-check">
          <strong>{t("upiFormatHeading")}</strong>
          <p>
            {t(
              analysis.upiStatus === "format_consistent"
                ? "upiFormatConsistent"
                : "upiFormatInvalid",
            )}
          </p>
        </div>
      )}

      <div className="phone-context-results">
        <h3>{t("phoneContextFindings")}</h3>
        {analysis.contextIndicators.length > 0 ? (
          <ul className="phone-indicator-list">
            {analysis.contextIndicators.map((indicator, index) => (
              <li key={`${indicator.id}-${index}`}>
                <strong>
                  {t(messageIndicatorLabels[indicator.id] ?? "indicators")}
                </strong>
                <code dir="auto">{indicator.evidence}</code>
              </li>
            ))}
          </ul>
        ) : (
          <p>{t("phoneNoContextFindings")}</p>
        )}
      </div>

      <div className="phone-guidance">
        <h3>{t("phoneSafetySteps")}</h3>
        <p>{t("phoneSafetyStepsDescription")}</p>
        <h3>{t("phoneReportOptions")}</h3>
        <p>{t("phoneReportOptionsDescription")}</p>
      </div>

      <p className="result-disclaimer">{t("phoneIdentityDisclaimer")}</p>
      <HistorySaveAction
        findings={analysis.contextIndicators.map((indicator) => indicator.id)}
        module="phone"
        risk={analysis.risk}
        t={t}
      />
    </section>
  );
}
