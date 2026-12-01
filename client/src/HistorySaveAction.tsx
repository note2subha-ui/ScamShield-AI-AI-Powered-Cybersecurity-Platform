import { useState } from "react";
import { BookmarkPlus } from "lucide-react";
import {
  saveHistoryRecord,
  type HistoryFinding,
  type HistoryModule,
  type HistoryRisk,
} from "./history-store";
import type { TranslationKey } from "./i18n";

export default function HistorySaveAction({
  module,
  risk,
  findings,
  t,
}: {
  module: HistoryModule;
  risk: HistoryRisk;
  findings: HistoryFinding[];
  t: (key: TranslationKey) => string;
}) {
  const [saved, setSaved] = useState(false);
  const [failed, setFailed] = useState(false);

  const save = () => {
    setFailed(false);
    try {
      saveHistoryRecord(module, risk, findings);
      setSaved(true);
    } catch {
      setFailed(true);
    }
  };

  return (
    <div className="history-save-action">
      <button
        className="button-secondary"
        disabled={saved}
        onClick={save}
        type="button"
      >
        <BookmarkPlus aria-hidden="true" size={15} />
        {t(saved ? "historySaved" : "historySave")}
      </button>
      {failed && (
        <p className="analyzer-error" role="alert">
          {t("historyStorageError")}
        </p>
      )}
      {saved && (
        <p className="history-save-note" role="status">
          {t("historySavedNote")}
        </p>
      )}
    </div>
  );
}
