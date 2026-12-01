import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Link2, ShieldCheck } from "lucide-react";
import {
  analyzeURL,
  type URLAnalysis,
  type URLIndicatorId,
  type URLInputStatus,
} from "@scamshield/shared";
import HistorySaveAction from "./HistorySaveAction";
import type { TranslationKey } from "./i18n";

type Props = {
  t: (key: TranslationKey) => string;
};

const indicatorLabels: Record<URLIndicatorId, TranslationKey> = {
  unsupported_scheme: "urlRuleUnsupportedScheme",
  missing_scheme: "urlRuleMissingScheme",
  insecure_http: "urlRuleInsecureHttp",
  ip_hostname: "urlRuleIpHostname",
  long_url: "urlRuleLongUrl",
  many_subdomains: "urlRuleManySubdomains",
  deceptive_subdomain: "urlRuleDeceptiveSubdomain",
  lookalike_domain: "urlRuleLookalikeDomain",
  unicode_hostname: "urlRuleUnicodeHostname",
  encoded_url: "urlRuleEncodedUrl",
  shortener: "urlRuleShortener",
  suspicious_query: "urlRuleSuspiciousQuery",
  external_redirect: "urlRuleExternalRedirect",
  executable_file: "urlRuleExecutableFile",
  embedded_credentials: "urlRuleEmbeddedCredentials",
  unusual_hostname: "urlRuleUnusualHostname",
  suspicious_port: "urlRuleSuspiciousPort",
  unqualified_hostname: "urlRuleUnqualifiedHostname",
  backslash_syntax: "urlRuleBackslashSyntax",
};

const severityLabels: Record<"high" | "medium" | "low", TranslationKey> = {
  high: "urlSeverityHigh",
  medium: "urlSeverityMedium",
  low: "urlSeverityLow",
};

const inputStatusLabels: Partial<Record<URLInputStatus, TranslationKey>> = {
  empty: "urlEmpty",
  invalid: "urlInvalid",
  too_long: "urlTooLong",
  unsupported_scheme: "urlUnsupported",
};

export default function URLAnalyzer({ t }: Props) {
  const [input, setInput] = useState("");
  const [analysis, setAnalysis] = useState<URLAnalysis | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnalysis(analyzeURL(input));
  };

  return (
    <section aria-labelledby="url-analyzer-heading" className="analyzer-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("localOnly")}
          </div>
          <h1 id="url-analyzer-heading">{t("url")}</h1>
          <p>{t("urlIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <Link2 size={25} />
        </span>
      </div>

      <form className="analyzer-grid" onSubmit={submit}>
        <div className="analyzer-card">
          <label className="analyzer-label" htmlFor="url-content">
            {t("urlInputLabel")}
          </label>
          <textarea
            autoCapitalize="none"
            autoComplete="url"
            id="url-content"
            maxLength={2048}
            onChange={(event) => {
              setInput(event.currentTarget.value);
              setAnalysis(null);
            }}
            placeholder={t("urlPlaceholder")}
            rows={5}
            spellCheck={false}
            value={input}
          />
          <div className="character-count">{input.length}/2048</div>
          <button
            className="button-primary analyzer-local-button"
            type="submit"
          >
            <ShieldCheck aria-hidden="true" size={16} />
            {t("urlAnalyze")}
          </button>
          <p className="url-safety-note">
            <ShieldCheck aria-hidden="true" size={14} />
            {t("urlDisclaimer")}
          </p>
        </div>

        <div aria-live="polite" className="analysis-results">
          {analysis ? (
            <URLResults analysis={analysis} t={t} />
          ) : (
            <div className="empty-results">
              <Link2 aria-hidden="true" size={25} />
              <strong>{t("urlAssessment")}</strong>
              <p>{t("urlNoResult")}</p>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

export function URLResults({
  analysis,
  saveHistory = true,
  t,
}: {
  analysis: URLAnalysis;
  saveHistory?: boolean;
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
  const statusKey = inputStatusLabels[analysis.inputStatus];
  const hasValidAnalysis =
    analysis.inputStatus === "ready" ||
    analysis.inputStatus === "unsupported_scheme";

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
          <span className="result-source">{t("urlAssessment")}</span>
          <h2>{t(riskKey)}</h2>
        </div>
      </div>

      {statusKey && (
        <p
          className={
            analysis.inputStatus === "unsupported_scheme"
              ? "url-status"
              : "analyzer-error"
          }
          role={
            analysis.inputStatus === "unsupported_scheme" ? "status" : "alert"
          }
        >
          {t(statusKey)}
        </p>
      )}

      {analysis.hostname && (
        <div className="url-hostname">
          <strong>{t("urlHost")}</strong>
          <code dir="ltr">{analysis.hostname}</code>
        </div>
      )}

      {analysis.indicators.length > 0 ? (
        <div className="url-indicators">
          <h3>{t("indicators")}</h3>
          {analysis.indicators.map((indicator, index) => (
            <article className="url-indicator" key={`${indicator.id}-${index}`}>
              <div className="url-indicator-heading">
                <strong>{t(indicatorLabels[indicator.id])}</strong>
                <span className={`severity severity-${indicator.severity}`}>
                  {t(severityLabels[indicator.severity])}
                </span>
              </div>
              <p>{indicator.explanation}</p>
              <div className="url-evidence">
                <strong>{t("urlEvidence")}</strong>
                <code dir="ltr">{indicator.evidence}</code>
              </div>
              <div className="url-recommendation">
                <strong>{t("urlRecommendation")}</strong>
                <p>{indicator.recommendation}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        hasValidAnalysis && (
          <p className="result-no-indicators">{t("urlNoIndicators")}</p>
        )
      )}

      <p className="result-disclaimer">{t("urlDisclaimer")}</p>
      {hasValidAnalysis && saveHistory && (
        <HistorySaveAction
          findings={analysis.indicators.map((indicator) => indicator.id)}
          module="url"
          risk={analysis.risk}
          t={t}
        />
      )}
    </section>
  );
}
