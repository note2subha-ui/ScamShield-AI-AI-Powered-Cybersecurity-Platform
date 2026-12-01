import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import {
  analyzeEmail,
  type EmailAnalysis,
  type EmailAuthenticationResult,
  type EmailIndicatorId,
} from "@scamshield/shared";
import { URLResults } from "./URLAnalyzer";
import HistorySaveAction from "./HistorySaveAction";
import type { TranslationKey } from "./i18n";

type Props = {
  t: (key: TranslationKey) => string;
};

type EmailFormValues = {
  senderAddress: string;
  subject: string;
  body: string;
  headers: string;
};

const indicatorLabels: Record<EmailIndicatorId, TranslationKey> = {
  urgency: "urgencyIndicator",
  sensitive_request: "sensitiveIndicator",
  payment_request: "paymentIndicator",
  reward_offer: "rewardIndicator",
  link_present: "linkIndicator",
  impersonation: "impersonationIndicator",
  threat: "emailThreatIndicator",
  social_engineering: "emailSocialEngineeringIndicator",
  attachment_reference: "emailAttachmentIndicator",
  suspicious_link: "emailLinkIndicator",
  sender_domain_mismatch: "emailSenderMismatchIndicator",
  reply_to_mismatch: "emailReplyToMismatchIndicator",
  return_path_mismatch: "emailReturnPathMismatchIndicator",
  authentication_failure: "emailAuthenticationFailureIndicator",
  hidden_text_controls: "emailHiddenTextIndicator",
  unusual_language: "emailUnusualLanguageIndicator",
};

const authenticationStatusLabels: Record<
  EmailAuthenticationResult["result"],
  TranslationKey
> = {
  pass: "emailAuthPass",
  fail: "emailAuthFail",
  softfail: "emailAuthSoftFail",
  neutral: "emailAuthNeutral",
  none: "emailAuthNone",
  temperror: "emailAuthTempError",
  permerror: "emailAuthPermError",
};

const protocolLabels: Record<
  EmailAuthenticationResult["protocol"],
  TranslationKey
> = {
  SPF: "emailSPF",
  DKIM: "emailDKIM",
  DMARC: "emailDMARC",
};

const inputStatusLabels: Partial<
  Record<EmailAnalysis["inputStatus"], TranslationKey>
> = {
  empty: "emailEmpty",
  too_long: "emailTooLong",
  invalid_sender: "emailInvalidSender",
};

export default function EmailAnalyzer({ t }: Props) {
  const [values, setValues] = useState<EmailFormValues>({
    senderAddress: "",
    subject: "",
    body: "",
    headers: "",
  });
  const [analysis, setAnalysis] = useState<EmailAnalysis | null>(null);

  const updateValue = (key: keyof EmailFormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setAnalysis(null);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnalysis(analyzeEmail(values));
  };

  return (
    <section aria-labelledby="email-analyzer-heading" className="analyzer-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("localOnly")}
          </div>
          <h1 id="email-analyzer-heading">{t("email")}</h1>
          <p>{t("emailIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <Mail size={25} />
        </span>
      </div>

      <form className="analyzer-grid" onSubmit={submit}>
        <div className="analyzer-card email-input-card">
          <label className="analyzer-label" htmlFor="email-sender">
            {t("emailSenderLabel")}
          </label>
          <input
            autoCapitalize="none"
            autoComplete="email"
            id="email-sender"
            maxLength={320}
            onChange={(event) =>
              updateValue("senderAddress", event.currentTarget.value)
            }
            placeholder={t("emailSenderPlaceholder")}
            type="text"
            value={values.senderAddress}
          />

          <label
            className="analyzer-label email-field-label"
            htmlFor="email-subject"
          >
            {t("emailSubjectLabel")}
          </label>
          <input
            id="email-subject"
            maxLength={512}
            onChange={(event) =>
              updateValue("subject", event.currentTarget.value)
            }
            placeholder={t("emailSubjectPlaceholder")}
            type="text"
            value={values.subject}
          />

          <label
            className="analyzer-label email-field-label"
            htmlFor="email-body"
          >
            {t("emailBodyLabel")}
          </label>
          <textarea
            id="email-body"
            maxLength={20_000}
            onChange={(event) => updateValue("body", event.currentTarget.value)}
            placeholder={t("emailBodyPlaceholder")}
            rows={7}
            value={values.body}
          />

          <details className="email-headers-input">
            <summary>{t("emailHeadersOptional")}</summary>
            <label className="analyzer-label" htmlFor="email-headers">
              {t("emailHeadersLabel")}
            </label>
            <textarea
              id="email-headers"
              maxLength={20_000}
              onChange={(event) =>
                updateValue("headers", event.currentTarget.value)
              }
              placeholder={t("emailHeadersPlaceholder")}
              rows={5}
              spellCheck={false}
              value={values.headers}
            />
          </details>

          <button
            className="button-primary analyzer-local-button"
            type="submit"
          >
            <ShieldCheck aria-hidden="true" size={16} />
            {t("emailAnalyze")}
          </button>
          <p className="url-safety-note">
            <ShieldCheck aria-hidden="true" size={14} />
            {t("emailLocalNote")}
          </p>
        </div>

        <div aria-live="polite" className="analysis-results">
          {analysis ? (
            <EmailResults analysis={analysis} t={t} />
          ) : (
            <div className="empty-results">
              <Mail aria-hidden="true" size={25} />
              <strong>{t("emailResultsTitle")}</strong>
              <p>{t("emailNoResult")}</p>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

function EmailResults({
  analysis,
  t,
}: {
  analysis: EmailAnalysis;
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
  const shouldShowResults =
    analysis.inputStatus !== "empty" && analysis.inputStatus !== "too_long";

  if (!shouldShowResults) {
    return (
      <div className="email-empty-result">
        <p className="analyzer-error" role="alert">
          <AlertTriangle aria-hidden="true" size={15} />
          {inputStatusKey ? t(inputStatusKey) : t("emailEmpty")}
        </p>
        <p className="result-disclaimer">{t("emailDisclaimer")}</p>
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
          <span className="result-source">{t("emailResultsTitle")}</span>
          <h2>{t(riskKey)}</h2>
        </div>
      </div>

      {inputStatusKey && (
        <p className="analyzer-error" role="alert">
          <AlertTriangle aria-hidden="true" size={15} />
          {t(inputStatusKey)}
        </p>
      )}

      {analysis.senderDomain && (
        <div className="url-hostname">
          <strong>{t("emailSenderDomain")}</strong>
          <code dir="ltr">{analysis.senderDomain}</code>
        </div>
      )}

      {analysis.indicators.length > 0 ? (
        <div className="email-indicators">
          <h3>{t("indicators")}</h3>
          {analysis.indicators.map((indicator, index) => (
            <article className="url-indicator" key={`${indicator.id}-${index}`}>
              <div className="url-indicator-heading">
                <strong>{t(indicatorLabels[indicator.id])}</strong>
                <span className={`severity severity-${indicator.severity}`}>
                  {t(
                    indicator.severity === "high"
                      ? "urlSeverityHigh"
                      : indicator.severity === "medium"
                        ? "urlSeverityMedium"
                        : "urlSeverityLow",
                  )}
                </span>
              </div>
              <code className="email-evidence" dir="auto">
                {indicator.evidence}
              </code>
            </article>
          ))}
        </div>
      ) : (
        analysis.risk !== "inconclusive" && (
          <p className="result-no-indicators">{t("emailNoIndicators")}</p>
        )
      )}

      <EmailLinkResults analysis={analysis} t={t} />
      <EmailHeaderResults headers={analysis.headers} t={t} />
      <section className="email-section">
        <h3>{t("emailSafetyHeading")}</h3>
        <p>{t("emailSafetySteps")}</p>
        <p>{t("emailAttachmentNote")}</p>
      </section>
      <p className="result-disclaimer">{t("emailDisclaimer")}</p>
      <HistorySaveAction
        findings={analysis.indicators.map((indicator) => indicator.id)}
        module="email"
        risk={analysis.risk}
        t={t}
      />
    </section>
  );
}

function EmailLinkResults({
  analysis,
  t,
}: {
  analysis: EmailAnalysis;
  t: Props["t"];
}) {
  return (
    <section className="email-section">
      <h3>{t("emailLinksHeading")}</h3>
      {analysis.links.length === 0 ? (
        <p>{t("emailNoLinks")}</p>
      ) : (
        analysis.links.map((link, index) => (
          <article
            className="email-link-result"
            key={`${link.hostname}-${index}`}
          >
            <URLResults analysis={link.analysis} saveHistory={false} t={t} />
          </article>
        ))
      )}
    </section>
  );
}

function EmailHeaderResults({
  headers,
  t,
}: {
  headers: EmailAnalysis["headers"];
  t: Props["t"];
}) {
  if (headers.status === "empty") {
    return (
      <section className="email-section">
        <h3>{t("emailHeadersTitle")}</h3>
        <p>{t("emailHeadersNotProvided")}</p>
      </section>
    );
  }

  return (
    <section className="email-section">
      <h3>{t("emailHeadersTitle")}</h3>
      <p className="email-header-warning">{t("emailHeaderWarning")}</p>
      {headers.from.length > 0 && (
        <HeaderValues label={t("emailFromHeader")} values={headers.from} />
      )}
      {headers.replyTo.length > 0 && (
        <HeaderValues
          label={t("emailReplyToHeader")}
          values={headers.replyTo}
        />
      )}
      {headers.returnPath.length > 0 && (
        <HeaderValues
          label={t("emailReturnPathHeader")}
          values={headers.returnPath}
        />
      )}

      <div className="email-header-group">
        <strong>{t("emailAuthResultsHeading")}</strong>
        {headers.authenticationResults.length === 0 ? (
          <p>{t("emailAuthNotReported")}</p>
        ) : (
          <ul>
            {headers.authenticationResults.map((result, index) => (
              <li key={`${result.protocol}-${result.source}-${index}`}>
                {t(protocolLabels[result.protocol])}:{" "}
                {t(authenticationStatusLabels[result.result])} ({result.source})
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="email-auth-explanations">
        <p>
          <strong>{t("emailSPF")}:</strong> {t("emailSPFExplanation")}
        </p>
        <p>
          <strong>{t("emailDKIM")}:</strong> {t("emailDKIMExplanation")}
        </p>
        <p>
          <strong>{t("emailDMARC")}:</strong> {t("emailDMARCExplanation")}
        </p>
      </div>

      <div className="email-header-group">
        <strong>{t("emailReceivedHeading")}</strong>
        {headers.received.length === 0 ? (
          <p>{t("emailReceivedNotReported")}</p>
        ) : (
          <details>
            <summary>
              {t("emailReceivedCount").replace(
                "{count}",
                String(headers.received.length),
              )}
            </summary>
            <ol>
              {headers.received.map((value, index) => (
                <li dir="auto" key={`${index}-${value.slice(0, 20)}`}>
                  <code>{value}</code>
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>

      {headers.malformedLineCount > 0 && (
        <p className="email-header-warning">
          {t("emailMalformedHeaders").replace(
            "{count}",
            String(headers.malformedLineCount),
          )}
        </p>
      )}
    </section>
  );
}

function HeaderValues({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="email-header-group">
      <strong>{label}</strong>
      <ul>
        {values.map((value, index) => (
          <li dir="auto" key={`${index}-${value.slice(0, 20)}`}>
            <code>{value}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
