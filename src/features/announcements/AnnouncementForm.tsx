import { useState } from "react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import type { Announcement, AnnouncementInput } from "../announcements/announcementsApi";
import { dhakaDayKey } from "../announcements/announcementsApi";

type AnnouncementFormProps = {
  initial?: Announcement;
  onSave: (input: AnnouncementInput) => Promise<void>;
  onCancel: () => void;
};

/** A bare date field's "2026-12-14" sent as a full time at the start of that Dhaka day. */
function toDateTime(day: string): string {
  return `${day}T00:00:00.000Z`;
}

function toDateField(value: string | undefined): string {
  return value ? dhakaDayKey(value) : dhakaDayKey(new Date());
}

/** The form for one announcement: title, message, starts on, ends on and whether it is published. */
export function AnnouncementForm({ initial, onSave, onCancel }: AnnouncementFormProps) {
  const { t } = useT();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [message, setMessage] = useState(initial?.message ?? "");
  const [startsOn, setStartsOn] = useState(toDateField(initial?.startsOn));
  const [endsOn, setEndsOn] = useState(toDateField(initial?.endsOn));
  const [published, setPublished] = useState(initial?.published ?? true);
  const [error, setError] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);

  const titleTooLong = title.length > 80;
  const messageTooLong = message.length > 300;
  const valid = title.trim().length > 0 && message.trim().length > 0 && !titleTooLong && !messageTooLong;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!valid) return;
    setError(undefined);
    setSaving(true);
    try {
      await onSave({
        endsOn: toDateTime(endsOn),
        message: message.trim(),
        published,
        startsOn: toDateTime(startsOn),
        title: title.trim()
      });
    } catch (caught) {
      console.error("Announcement could not be saved", caught);
      setError(t("editor.saveFailed"));
      setSaving(false);
    }
  }

  return (
    <form className="ed-form" onSubmit={submit} noValidate>
      <label className="ds-field">
        <span>{t("editor.field.title")}</span>
        <input className="ds-input" value={title} maxLength={80} onChange={(event) => setTitle(event.target.value)} />
        <small className="ed-hint">{title.length}/80</small>
      </label>
      <label className="ds-field">
        <span>{t("editor.field.message")}</span>
        <textarea className="ds-textarea" rows={4} value={message} maxLength={300} onChange={(event) => setMessage(event.target.value)} />
        <small className="ed-hint">{message.length}/300</small>
      </label>
      <div className="ed-dates">
        <label className="ds-field">
          <span>{t("editor.field.startsOn")}</span>
          <input className="ds-input" type="date" value={startsOn} onChange={(event) => setStartsOn(event.target.value)} />
        </label>
        <label className="ds-field">
          <span>{t("editor.field.endsOn")}</span>
          <input className="ds-input" type="date" value={endsOn} onChange={(event) => setEndsOn(event.target.value)} />
        </label>
      </div>
      <label className="ed-checkbox">
        <input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} />
        <span>{t("editor.field.published")}</span>
      </label>
      {error ? <p className="ed-error" role="alert">{error}</p> : null}
      <div className="ed-form-actions">
        <button type="submit" className="ds-btn" disabled={!valid || saving}>{saving ? t("common.loading") : t("common.save")}</button>
        <button type="button" className="ds-btn ds-btn-ghost" onClick={onCancel}>{t("common.cancel")}</button>
      </div>
    </form>
  );
}
