import { useMemo, useState } from "react";
import { RotateCcw, ShieldCheck } from "lucide-react";
import type { TranslationKey } from "./i18n";

type Answer = "yes" | "no" | "unsure" | "na";
type QuestionId =
  | "passwords"
  | "reuse"
  | "mfa"
  | "updates"
  | "lock"
  | "backup"
  | "phishing"
  | "browser"
  | "permissions"
  | "wifi"
  | "recovery";

type Question = {
  id: QuestionId;
  label: TranslationKey;
  action: TranslationKey;
  group: "accounts" | "devices" | "habits";
};

const questions: Question[] = [
  {
    id: "passwords",
    label: "checkupQuestionPasswords",
    action: "checkupActionPasswords",
    group: "accounts",
  },
  {
    id: "reuse",
    label: "checkupQuestionReuse",
    action: "checkupActionReuse",
    group: "accounts",
  },
  {
    id: "mfa",
    label: "checkupQuestionMFA",
    action: "checkupActionMFA",
    group: "accounts",
  },
  {
    id: "recovery",
    label: "checkupQuestionRecovery",
    action: "checkupActionRecovery",
    group: "accounts",
  },
  {
    id: "updates",
    label: "checkupQuestionUpdates",
    action: "checkupActionUpdates",
    group: "devices",
  },
  {
    id: "lock",
    label: "checkupQuestionLock",
    action: "checkupActionLock",
    group: "devices",
  },
  {
    id: "backup",
    label: "checkupQuestionBackup",
    action: "checkupActionBackup",
    group: "devices",
  },
  {
    id: "permissions",
    label: "checkupQuestionPermissions",
    action: "checkupActionPermissions",
    group: "devices",
  },
  {
    id: "phishing",
    label: "checkupQuestionPhishing",
    action: "checkupActionPhishing",
    group: "habits",
  },
  {
    id: "browser",
    label: "checkupQuestionBrowser",
    action: "checkupActionBrowser",
    group: "habits",
  },
  {
    id: "wifi",
    label: "checkupQuestionWifi",
    action: "checkupActionWifi",
    group: "habits",
  },
];

const groups = ["accounts", "devices", "habits"] as const;
const answers: Answer[] = ["yes", "no", "unsure", "na"];
const answerPoints: Record<Exclude<Answer, "na">, number> = {
  yes: 2,
  unsure: 1,
  no: 0,
};

export default function CyberSafetyCheckup({
  t,
}: {
  t: (key: TranslationKey) => string;
}) {
  const [values, setValues] = useState<Partial<Record<QuestionId, Answer>>>({});
  const [checkedActions, setCheckedActions] = useState<Set<QuestionId>>(
    () => new Set(),
  );
  const answeredCount = Object.keys(values).length;
  const completed = answeredCount === questions.length;

  const result = useMemo(() => {
    if (!completed) return null;
    const applicable = questions.filter(
      (question) => values[question.id] !== "na",
    );
    const scored = applicable.reduce((total, question) => {
      const answer = values[question.id];
      return total + (answer && answer !== "na" ? answerPoints[answer] : 0);
    }, 0);
    const maximum = applicable.length * 2;
    const score = maximum > 0 ? Math.round((scored / maximum) * 100) : null;
    return {
      score,
      strengths: applicable.filter((question) => values[question.id] === "yes"),
      actions: applicable.filter(
        (question) =>
          values[question.id] === "no" || values[question.id] === "unsure",
      ),
    };
  }, [completed, values]);

  const reset = () => {
    setValues({});
    setCheckedActions(new Set());
  };
  const scoreDisplay =
    result === null
      ? "—"
      : result.score === null
        ? t("checkupNotApplicable")
        : `${result.score}%`;

  return (
    <section aria-labelledby="checkup-heading" className="content-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("checkupEyebrow")}
          </div>
          <h1 id="checkup-heading">{t("checkup")}</h1>
          <p>{t("checkupIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <ShieldCheck size={25} />
        </span>
      </div>

      <div className="checkup-overview">
        <div className="checkup-score">
          <strong>{scoreDisplay}</strong>
          <span>{t("checkupScore")}</span>
        </div>
        <div>
          <strong>{t("checkupProgress")}</strong>
          <p>
            {t("checkupAnswered")
              .replace("{answered}", String(answeredCount))
              .replace("{total}", String(questions.length))}
          </p>
          <p className="checkup-scoring-note">{t("checkupScoring")}</p>
        </div>
      </div>

      <div className="checkup-questionnaire">
        {groups.map((group) => (
          <fieldset className="checkup-group" key={group}>
            <legend>
              {t(`checkupGroup${capitalize(group)}` as TranslationKey)}
            </legend>
            {questions
              .filter((question) => question.group === group)
              .map((question) => (
                <div className="checkup-question" key={question.id}>
                  <span>{t(question.label)}</span>
                  <div
                    aria-label={t(question.label)}
                    className="checkup-answer-options"
                    role="radiogroup"
                  >
                    {answers.map((answer) => (
                      <label key={answer}>
                        <input
                          checked={values[question.id] === answer}
                          name={question.id}
                          onChange={() => {
                            setValues((current) => ({
                              ...current,
                              [question.id]: answer,
                            }));
                            setCheckedActions(new Set());
                          }}
                          type="radio"
                          value={answer}
                        />
                        {t(
                          `checkupAnswer${capitalize(answer)}` as TranslationKey,
                        )}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
          </fieldset>
        ))}
        <div className="checkup-actions">
          <button className="button-secondary" onClick={reset} type="button">
            <RotateCcw aria-hidden="true" size={15} />
            {t("checkupReset")}
          </button>
        </div>
      </div>

      {result && (
        <section aria-live="polite" className="checkup-results">
          <h2>{t("checkupResults")}</h2>
          {result.score === null ? (
            <p>{t("checkupAllNotApplicable")}</p>
          ) : (
            <>
              {result.strengths.length > 0 && (
                <div>
                  <h3>{t("checkupStrengths")}</h3>
                  <ul>
                    {result.strengths.map((question) => (
                      <li key={question.id}>{t(question.label)}</li>
                    ))}
                  </ul>
                </div>
              )}
              {result.actions.length > 0 && (
                <div>
                  <h3>{t("checkupWeakAreas")}</h3>
                  <ul>
                    {result.actions.map((question) => (
                      <li key={question.id}>{t(question.label)}</li>
                    ))}
                  </ul>
                  <h3>{t("checkupPriorityActions")}</h3>
                  <ul>
                    {result.actions.map((question) => (
                      <li key={question.id}>
                        <label className="checkup-recommendation">
                          <input
                            checked={checkedActions.has(question.id)}
                            onChange={() =>
                              setCheckedActions((current) => {
                                const next = new Set(current);
                                if (next.has(question.id))
                                  next.delete(question.id);
                                else next.add(question.id);
                                return next;
                              })
                            }
                            type="checkbox"
                          />
                          {t(question.action)}
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {result.actions.length === 0 && <p>{t("checkupAllStrong")}</p>}
            </>
          )}
          <p className="result-disclaimer">{t("checkupDisclaimer")}</p>
        </section>
      )}
    </section>
  );
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
