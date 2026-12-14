import { useT } from "../../lib/i18n/LocalizationProvider";

/** The Messages tab of the editors' area. Reading visitor messages is a later step; for now it shows its empty note. */
export function MessagesSection() {
  const { t } = useT();
  return (
    <div className="ed-panel">
      <div className="ds-page-head">
        <h2 className="ds-h2">{t("editor.messages")}</h2>
      </div>
      <p className="ed-muted">{t("editor.messagesEmpty")}</p>
    </div>
  );
}
