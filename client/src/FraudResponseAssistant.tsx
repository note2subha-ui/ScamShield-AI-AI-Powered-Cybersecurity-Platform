import { useMemo, useState } from "react";
import { CheckCircle2, Siren } from "lucide-react";
import type { TranslationKey } from "./i18n";

type ScenarioId =
  | "clicked"
  | "otp"
  | "password"
  | "banking"
  | "upi"
  | "apk"
  | "remote"
  | "qr"
  | "identity"
  | "other";
type FollowUpId = "credentials" | "download" | "permission" | "otp";
type Answer = "yes" | "no" | "unsure";

type Scenario = {
  id: ScenarioId;
  title: TranslationKey;
  description: TranslationKey;
  actions: TranslationKey[];
};

const scenarios: Scenario[] = [
  {
    id: "clicked",
    title: "emergencyClicked",
    description: "emergencyClickedDescription",
    actions: ["emergencyClickedAction"],
  },
  {
    id: "otp",
    title: "emergencyOTP",
    description: "emergencyOTPDescription",
    actions: [
      "emergencySecureAccounts",
      "emergencyContactProvider",
      "emergencyPreserveEvidence",
    ],
  },
  {
    id: "password",
    title: "emergencyPassword",
    description: "emergencyPasswordDescription",
    actions: [
      "emergencyChangePassword",
      "emergencySecureEmail",
      "emergencyRevokeSessions",
      "emergencyEnableMFA",
    ],
  },
  {
    id: "banking",
    title: "emergencyBanking",
    description: "emergencyBankingDescription",
    actions: [
      "emergencyContactBank",
      "emergencySecureBanking",
      "emergencyPreserveEvidence",
    ],
  },
  {
    id: "upi",
    title: "emergencyUPI",
    description: "emergencyUPIDescription",
    actions: [
      "emergencyContactBank",
      "emergencySecureBanking",
      "emergencyPreserveEvidence",
    ],
  },
  {
    id: "apk",
    title: "emergencyAPK",
    description: "emergencyAPKDescription",
    actions: [
      "emergencyStopApp",
      "emergencyUseTrustedDevice",
      "emergencySeekSupport",
      "emergencyPreserveEvidence",
    ],
  },
  {
    id: "remote",
    title: "emergencyRemote",
    description: "emergencyRemoteDescription",
    actions: [
      "emergencyStopApp",
      "emergencyRevokeRemoteAccess",
      "emergencyUseTrustedDevice",
      "emergencyContactBank",
    ],
  },
  {
    id: "qr",
    title: "emergencyQR",
    description: "emergencyQRDescription",
    actions: [
      "emergencyQRAction",
      "emergencyContactBank",
      "emergencyPreserveEvidence",
    ],
  },
  {
    id: "identity",
    title: "emergencyIdentity",
    description: "emergencyIdentityDescription",
    actions: [
      "emergencySecureAccounts",
      "emergencyContactProvider",
      "emergencyPreserveEvidence",
    ],
  },
  {
    id: "other",
    title: "emergencyOther",
    description: "emergencyOtherDescription",
    actions: [
      "emergencyStopContact",
      "emergencyContactProvider",
      "emergencyPreserveEvidence",
    ],
  },
];

const clickedQuestions: Array<{
  id: FollowUpId;
  label: TranslationKey;
  action: TranslationKey;
}> = [
  {
    id: "credentials",
    label: "emergencyFollowupCredentials",
    action: "emergencyChangePassword",
  },
  {
    id: "download",
    label: "emergencyFollowupDownload",
    action: "emergencyAPKAction",
  },
  {
    id: "permission",
    label: "emergencyFollowupPermission",
    action: "emergencyRevokeRemoteAccess",
  },
  {
    id: "otp",
    label: "emergencyFollowupOTP",
    action: "emergencyContactBank",
  },
];

export default function FraudResponseAssistant({
  t,
}: {
  t: (key: TranslationKey) => string;
}) {
  const [selectedId, setSelectedId] = useState<ScenarioId | null>(null);
  const [followUps, setFollowUps] = useState<
    Partial<Record<FollowUpId, Answer>>
  >({});
  const [completed, setCompleted] = useState<Set<string>>(() => new Set());
  const scenario = scenarios.find((item) => item.id === selectedId);

  const actions = useMemo<TranslationKey[]>(() => {
    if (!scenario) return [];
    const result: TranslationKey[] = [
      ...scenario.actions,
      "emergencyPreserveEvidence",
    ];
    if (scenario.id === "clicked") {
      if (followUps.credentials && followUps.credentials !== "no") {
        result.push("emergencyChangePassword", "emergencySecureEmail");
      }
      if (followUps.download && followUps.download !== "no") {
        result.push("emergencyAPKAction", "emergencySeekSupport");
      }
      if (followUps.permission && followUps.permission !== "no") {
        result.push("emergencyRevokeRemoteAccess");
      }
      if (followUps.otp && followUps.otp !== "no") {
        result.push(
          "emergencyContactProvider",
          "emergencyContactBank",
          "emergencySecureBanking",
        );
      }
    }
    return [...new Set(result)];
  }, [followUps, scenario]);
  const selectScenario = (id: ScenarioId) => {
    setSelectedId(id);
    setFollowUps({});
    setCompleted(new Set());
  };

  const toggleCompleted = (action: string) => {
    setCompleted((current) => {
      const next = new Set(current);
      if (next.has(action)) next.delete(action);
      else next.add(action);
      return next;
    });
  };

  return (
    <section aria-labelledby="emergency-heading" className="content-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("emergencyEyebrow")}
          </div>
          <h1 id="emergency-heading">{t("emergency")}</h1>
          <p>{t("emergencyIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <Siren size={25} />
        </span>
      </div>

      <div className="emergency-scenario-grid">
        {scenarios.map((item) => (
          <button
            aria-pressed={selectedId === item.id}
            className={`emergency-scenario${selectedId === item.id ? " selected" : ""}`}
            key={item.id}
            onClick={() => selectScenario(item.id)}
            type="button"
          >
            <strong>{t(item.title)}</strong>
            <span>{t(item.description)}</span>
          </button>
        ))}
      </div>

      {scenario && (
        <section aria-live="polite" className="emergency-guidance">
          <h2>{t("emergencyChecklist")}</h2>
          {scenario.id === "clicked" && (
            <fieldset className="emergency-followups">
              <legend>{t("emergencyFollowupIntro")}</legend>
              {clickedQuestions.map((question) => (
                <div className="emergency-followup" key={question.id}>
                  <span>{t(question.label)}</span>
                  <div className="checkup-answer-options">
                    {(["yes", "no", "unsure"] as const).map((answer) => (
                      <label key={answer}>
                        <input
                          checked={followUps[question.id] === answer}
                          name={`followup-${question.id}`}
                          onChange={() => {
                            setFollowUps((current) => ({
                              ...current,
                              [question.id]: answer,
                            }));
                            setCompleted(new Set());
                          }}
                          type="radio"
                          value={answer}
                        />
                        {t(
                          `checkupAnswer${answer === "unsure" ? "Unsure" : answer === "yes" ? "Yes" : "No"}` as TranslationKey,
                        )}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>
          )}

          {scenario.id === "clicked" &&
            Object.keys(followUps).length === clickedQuestions.length &&
            Object.values(followUps).every((answer) => answer === "no") && (
              <p className="emergency-reassurance">
                {t("emergencyClickedAlone")}
              </p>
            )}

          <p className="emergency-completion">
            {t("emergencyActionsDone")
              .replace(
                "{done}",
                String(
                  actions.filter((action) => completed.has(action)).length,
                ),
              )
              .replace("{total}", String(actions.length))}
          </p>
          <ul className="emergency-action-list">
            {actions.map((action) => (
              <li key={action}>
                <label>
                  <input
                    checked={completed.has(action)}
                    onChange={() => toggleCompleted(action)}
                    type="checkbox"
                  />
                  <span>{t(action)}</span>
                </label>
              </li>
            ))}
          </ul>

          <div className="emergency-reporting">
            <h3>{t("emergencyReporting")}</h3>
            <p>{t("emergencyReportGuidance")}</p>
            <p className="emergency-official-links">
              <a href="tel:1930">{t("emergencyCall1930")}</a>
              <a
                href="https://www.cybercrime.gov.in"
                rel="noopener noreferrer"
                target="_blank"
              >
                {t("emergencyOfficialPortal")}
              </a>
            </p>
          </div>
          <div className="emergency-warning">
            <CheckCircle2 aria-hidden="true" size={17} />
            <p>{t("emergencyLimitations")}</p>
          </div>
          <p className="result-disclaimer">{t("emergencyRecoveryScam")}</p>
        </section>
      )}
    </section>
  );
}
