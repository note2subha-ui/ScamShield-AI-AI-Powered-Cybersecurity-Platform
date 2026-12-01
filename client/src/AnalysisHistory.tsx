import { useMemo, useState } from "react";
import { Download, History, Trash2 } from "lucide-react";
import {
  clearHistoryRecords,
  deleteHistoryRecord,
  getHistoryRecords,
  type AnalysisHistoryRecord,
  type HistoryFinding,
} from "./history-store";
import type { TranslationKey } from "./i18n";

type Props = {
  language: "en" | "hi" | "bn";
  t: (key: TranslationKey) => string;
};

const moduleLabels: Record<AnalysisHistoryRecord["module"], TranslationKey> = {
  message: "message",
  url: "url",
  qr: "qr",
  email: "email",
  phone: "phone",
};

const riskLabels: Record<AnalysisHistoryRecord["risk"], TranslationKey> = {
  high: "riskHigh",
  medium: "riskMedium",
  low: "riskLow",
  inconclusive: "riskInconclusive",
  reviewed: "historyReviewed",
};

const findingLabels: Record<HistoryFinding, TranslationKey> = {
  urgency: "urgencyIndicator",
  sensitive_request: "sensitiveIndicator",
  payment_request: "paymentIndicator",
  reward_offer: "rewardIndicator",
  link_present: "linkIndicator",
  impersonation: "impersonationIndicator",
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
  url: "qrTypeURL",
  payment: "qrTypePayment",
  text: "qrTypeText",
  contact: "qrTypeContact",
  wifi: "qrTypeWifi",
  unsupported: "qrTypeUnsupported",
};

const localeCodes = {
  en: "en",
  hi: "hi-IN",
  bn: "bn-BD",
} as const;

export default function AnalysisHistory({ language, t }: Props) {
  const [initialHistory] = useState(readInitialHistory);
  const [records, setRecords] = useState(initialHistory.records);
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const [error, setError] = useState(initialHistory.error);

  const selectedRecords = useMemo(
    () => records.filter((record) => selected.has(record.id)),
    [records, selected],
  );

  const removeRecord = (id: string) => {
    try {
      deleteHistoryRecord(id);
      setRecords((current) => current.filter((record) => record.id !== id));
      setSelected((current) => {
        const next = new Set(current);
        next.delete(id);
        return next;
      });
      setError(false);
    } catch {
      setError(true);
    }
  };

  const clearAll = () => {
    try {
      clearHistoryRecords();
      setRecords([]);
      setSelected(new Set());
      setExpanded(new Set());
      setError(false);
    } catch {
      setError(true);
    }
  };

  const exportSelected = () => {
    const exportData = selectedRecords.map(({ module, risk, createdAt, findings }) => ({
      module,
      risk,
      createdAt,
      findings,
    }));
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "scamshield-analysis-history.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleSelected = (id: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleExpanded = (id: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section aria-labelledby="history-heading" className="content-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("historyLocal")}
          </div>
          <h1 id="history-heading">{t("history")}</h1>
          <p>{t("historyIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <History size={25} />
        </span>
      </div>

      <div className="history-toolbar">
        <p>{t("historyPrivacy")}</p>
        <div className="history-toolbar-actions">
          <button
            className="button-secondary"
            disabled={selectedRecords.length === 0}
            onClick={exportSelected}
            type="button"
          >
            <Download aria-hidden="true" size={15} />
            {t("historyExport")} ({selectedRecords.length})
          </button>
          <button
            className="button-secondary"
            disabled={records.length === 0 && !error}
            onClick={clearAll}
            type="button"
          >
            <Trash2 aria-hidden="true" size={15} />
            {t("historyClearAll")}
          </button>
        </div>
      </div>

      {error && (
        <div className="history-error" role="alert">
          <p>{t("historyStorageError")}</p>
          <button className="button-secondary" onClick={clearAll} type="button">
            {t("historyClearCorrupt")}
          </button>
        </div>
      )}

      {records.length === 0 && !error && (
        <div className="empty-results">
          <History aria-hidden="true" size={25} />
          <strong>{t("historyEmptyTitle")}</strong>
          <p>{t("historyEmpty")}</p>
        </div>
      )}

      {records.length > 0 && (
        <div aria-label={t("historyRecords")} className="history-list">
          {records.map((record) => (
            <article className="history-record" key={record.id}>
              <label className="history-select">
                <input
                  aria-label={`${t("historySelect")} ${t(moduleLabels[record.module])}`}
                  checked={selected.has(record.id)}
                  onChange={() => toggleSelected(record.id)}
                  type="checkbox"
                />
              </label>
              <div className="history-record-main">
                <div className="history-record-heading">
                  <strong>{t(moduleLabels[record.module])}</strong>
                  <span className={`history-risk risk-${record.risk}`}>
                    {t(riskLabels[record.risk])}
                  </span>
                </div>
                <time dateTime={record.createdAt}>
                  {new Intl.DateTimeFormat(localeCodes[language], {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(record.createdAt))}
                </time>
                {expanded.has(record.id) && (
                  <p className="history-detail">
                    {t("historyRecordDetail")}{" "}
                    {record.findings.length > 0
                      ? record.findings
                          .map((finding) => t(findingLabels[finding]))
                          .join(", ")
                      : t("historyNoFindings")}
                  </p>
                )}
              </div>
              <div className="history-record-actions">
                <button
                  className="button-quiet"
                  onClick={() => toggleExpanded(record.id)}
                  type="button"
                >
                  {t(
                    expanded.has(record.id)
                      ? "historyHideDetails"
                      : "historyDetails",
                  )}
                </button>
                <button
                  aria-label={`${t("historyDelete")} ${t(moduleLabels[record.module])}`}
                  className="icon-button"
                  onClick={() => removeRecord(record.id)}
                  type="button"
                >
                  <Trash2 aria-hidden="true" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function readInitialHistory(): {
  records: AnalysisHistoryRecord[];
  error: boolean;
} {
  try {
    return { records: getHistoryRecords(), error: false };
  } catch {
    return { records: [], error: true };
  }
}
