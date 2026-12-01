import { useMemo, useState } from "react";
import { BookOpen, CheckCircle2, RotateCcw } from "lucide-react";
import {
  clearLabProgress,
  getCompletedLabTopics,
  labTopicIds,
  markLabTopicComplete,
  type LabTopicId,
} from "./lab-progress";
import type { TranslationKey } from "./i18n";

type Topic = {
  id: LabTopicId;
  title: TranslationKey;
  lesson: TranslationKey;
};

const topics: Topic[] = [
  { id: "phishing", title: "labTopicPhishing", lesson: "labLessonPhishing" },
  { id: "smishing", title: "labTopicSmishing", lesson: "labLessonSmishing" },
  { id: "vishing", title: "labTopicVishing", lesson: "labLessonVishing" },
  { id: "qr", title: "labTopicQR", lesson: "labLessonQR" },
  { id: "upi", title: "labTopicUPI", lesson: "labLessonUPI" },
  { id: "fakeKYC", title: "labTopicKYC", lesson: "labLessonKYC" },
  { id: "lottery", title: "labTopicLottery", lesson: "labLessonLottery" },
  {
    id: "investment",
    title: "labTopicInvestment",
    lesson: "labLessonInvestment",
  },
  {
    id: "socialEngineering",
    title: "labTopicSocialEngineering",
    lesson: "labLessonSocialEngineering",
  },
  {
    id: "identityTheft",
    title: "labTopicIdentityTheft",
    lesson: "labLessonIdentityTheft",
  },
  { id: "passwords", title: "labTopicPasswords", lesson: "labLessonPasswords" },
  { id: "mfa", title: "labTopicMFA", lesson: "labLessonMFA" },
  {
    id: "safeBrowsing",
    title: "labTopicSafeBrowsing",
    lesson: "labLessonSafeBrowsing",
  },
  {
    id: "remoteAccess",
    title: "labTopicRemoteAccess",
    lesson: "labLessonRemoteAccess",
  },
];

type Props = {
  t: (key: TranslationKey) => string;
};

export default function CyberAwarenessLab({ t }: Props) {
  const [selectedId, setSelectedId] = useState<LabTopicId>("phishing");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(
    null,
  );
  const [initialProgress] = useState(readInitialProgress);
  const [completed, setCompleted] = useState(initialProgress.completed);
  const [storageError, setStorageError] = useState(initialProgress.error);
  const selectedTopic = useMemo(
    () => topics.find((topic) => topic.id === selectedId) ?? topics[0],
    [selectedId],
  );

  const selectTopic = (id: LabTopicId) => {
    setSelectedId(id);
    setAnswer("");
    setFeedback(null);
  };

  const submitAnswer = () => {
    if (!answer) return;
    if (answer !== "verify") {
      setFeedback("incorrect");
      return;
    }
    try {
      setCompleted(new Set(markLabTopicComplete(selectedId)));
      setStorageError(false);
      setFeedback("correct");
    } catch {
      setStorageError(true);
      setFeedback("correct");
    }
  };

  const resetProgress = () => {
    try {
      clearLabProgress();
      setCompleted(new Set());
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  };

  if (!selectedTopic) return null;

  return (
    <section aria-labelledby="lab-heading" className="content-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("labEyebrow")}
          </div>
          <h1 id="lab-heading">{t("lab")}</h1>
          <p>{t("labIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <BookOpen size={25} />
        </span>
      </div>

      <div className="lab-progress">
        <div>
          <strong>{t("labProgress")}</strong>
          <span>
            {t("labProgressCount")
              .replace("{completed}", String(completed.size))
              .replace("{total}", String(labTopicIds.length))}
          </span>
        </div>
        <progress max={labTopicIds.length} value={completed.size} />
        <button className="button-quiet" onClick={resetProgress} type="button">
          <RotateCcw aria-hidden="true" size={14} />
          {t("labResetProgress")}
        </button>
      </div>

      {storageError && (
        <p className="analyzer-error" role="alert">
          {t("labStorageError")}
        </p>
      )}

      <div className="lab-layout">
        <nav aria-label={t("labTopics")} className="lab-topic-list">
          {topics.map((topic) => (
            <button
              aria-current={selectedId === topic.id ? "page" : undefined}
              className={`lab-topic${selectedId === topic.id ? " active" : ""}`}
              key={topic.id}
              onClick={() => selectTopic(topic.id)}
              type="button"
            >
              <span>{t(topic.title)}</span>
              {completed.has(topic.id) && (
                <CheckCircle2 aria-label={t("labCompleted")} size={15} />
              )}
            </button>
          ))}
        </nav>

        <article className="lab-lesson">
          <div className="lab-topic-eyebrow">{t("labLearningModule")}</div>
          <h2>{t(selectedTopic.title)}</h2>
          <p>{t(selectedTopic.lesson)}</p>
          <div className="lab-fiction">
            <strong>{t("labFictionalScenario")}</strong>
            <p>
              {t("labScenarioTemplate").replace(
                "{topic}",
                t(selectedTopic.title),
              )}
            </p>
            <small>{t("labFictionDisclaimer")}</small>
          </div>
          <fieldset className="lab-quiz">
            <legend>{t("labQuizQuestion")}</legend>
            {(["verify", "follow", "share"] as const).map((choice) => (
              <label key={choice}>
                <input
                  checked={answer === choice}
                  name="lab-quiz-answer"
                  onChange={() => {
                    setAnswer(choice);
                    setFeedback(null);
                  }}
                  type="radio"
                  value={choice}
                />
                {t(`labQuizChoice${capitalize(choice)}` as TranslationKey)}
              </label>
            ))}
            <button
              className="button-primary"
              disabled={!answer}
              onClick={submitAnswer}
              type="button"
            >
              {t("labCheckAnswer")}
            </button>
          </fieldset>
          {feedback && (
            <p
              className={`lab-feedback lab-feedback-${feedback}`}
              role="status"
            >
              {t(feedback === "correct" ? "labCorrect" : "labIncorrect")}
            </p>
          )}
        </article>
      </div>
    </section>
  );
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function readInitialProgress(): {
  completed: Set<LabTopicId>;
  error: boolean;
} {
  try {
    return { completed: new Set(getCompletedLabTopics()), error: false };
  } catch {
    return { completed: new Set(), error: true };
  }
}
