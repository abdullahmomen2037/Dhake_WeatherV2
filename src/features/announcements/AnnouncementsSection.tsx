import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";
import type { Announcement, AnnouncementInput } from "./announcementsApi";
import {
  createAnnouncement,
  removeAnnouncement,
  updateAnnouncement,
  useAnnouncements
} from "./announcementsApi";
import { AnnouncementForm } from "./AnnouncementForm";

/** The Announcements list inside the editors' area: the entries, a New button, and a form to add or change one. */
export function AnnouncementsSection() {
  const { t } = useT();
  const queryClient = useQueryClient();
  const list = useAnnouncements();
  const [editing, setEditing] = useState<Announcement | "new" | undefined>();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["announcements"] });
  const create = useMutation({ mutationFn: createAnnouncement, onSuccess: refresh });
  const update = useMutation({
    mutationFn: ({ itemId, input }: { itemId: string; input: AnnouncementInput }) => updateAnnouncement(itemId, input),
    onSuccess: refresh
  });
  const remove = useMutation({
    mutationFn: (itemId: string) => removeAnnouncement(itemId),
    onSuccess: refresh
  });

  async function save(input: AnnouncementInput) {
    if (editing === "new") await create.mutateAsync(input);
    else if (editing && editing.itemId) await update.mutateAsync({ itemId: editing.itemId, input });
    setEditing(undefined);
    setSaved(true);
    setError(undefined);
  }

  async function removeOne(item: Announcement) {
    if (!item.itemId) return;
    try {
      await remove.mutateAsync(item.itemId);
      setSaved(false);
      setError(undefined);
    } catch (caught) {
      console.error("Announcement could not be removed", caught);
      setError(t("editor.removeFailed"));
    }
  }

  if (list.isLoading) return <p className="ed-muted">{t("common.loading")}</p>;
  if (list.isError) return <Alert tone="error">{t("editor.announcementsFailed")}</Alert>;

  if (editing) {
    return (
      <div className="ed-panel">
        <h2 className="ds-h2">{editing === "new" ? t("editor.new") : t("editor.edit")}</h2>
        <AnnouncementForm initial={editing === "new" ? undefined : editing} onSave={save} onCancel={() => setEditing(undefined)} />
      </div>
    );
  }

  const items = list.data ?? [];

  return (
    <div className="ed-panel">
      <div className="ds-page-head">
        <h2 className="ds-h2">{t("editor.announcements")}</h2>
        <button type="button" className="ds-btn" onClick={() => { setSaved(false); setEditing("new"); }}>
          {t("editor.new")}
        </button>
      </div>
      {saved ? <p className="ed-saved" role="status">{t("editor.saved")}</p> : null}
      {error ? <Alert tone="error">{error}</Alert> : null}
      {items.length === 0 ? (
        <p className="ed-muted">{t("editor.empty")}</p>
      ) : (
        <ul className="ed-list">
          {items.map((item) => (
            <li key={item.itemId} className="ed-row">
              <div className="ed-row-main">
                <h3>{item.title}</h3>
                <p>{item.message}</p>
                <span className="ed-row-meta">
                  {item.startsOn ? dhakaShort(item.startsOn) : ""} {" – "} {item.endsOn ? dhakaShort(item.endsOn) : ""}
                  {" · "}
                  {item.published ? t("editor.publishedOn") : t("editor.publishedOff")}
                </span>
              </div>
              <div className="ed-row-actions">
                <button type="button" className="ds-btn ds-btn-secondary ds-btn-sm" onClick={() => { setSaved(false); setEditing(item); }}>
                  {t("editor.edit")}
                </button>
                <button type="button" className="ds-btn ds-btn-ghost ds-btn-sm" onClick={() => void removeOne(item)} disabled={remove.isPending}>
                  {t("editor.remove")}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function dhakaShort(value: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" }).format(new Date(value));
}
