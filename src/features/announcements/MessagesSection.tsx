import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";
import { removeContactMessage, sentAtDhaka, useContactMessages } from "../contact/contactApi";

/** The Messages tab of the editors' area: what visitors sent, newest first, each removable once read. */
export function MessagesSection() {
  const { t } = useT();
  const queryClient = useQueryClient();
  const list = useContactMessages();
  const [error, setError] = useState<string | undefined>();

  const remove = useMutation({
    mutationFn: (itemId: string) => removeContactMessage(itemId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contact-messages"] })
  });

  async function removeOne(itemId: string | undefined) {
    if (!itemId) return;
    try {
      await remove.mutateAsync(itemId);
      setError(undefined);
    } catch (caught) {
      console.error("Message could not be removed", caught);
      setError(t("editor.msg.removeFailed"));
    }
  }

  return (
    <div className="ed-panel">
      <div className="ds-page-head">
        <h2 className="ds-h2">{t("editor.messages")}</h2>
      </div>
      {list.isLoading ? <p className="ed-muted">{t("common.loading")}</p> : null}
      {list.isError ? <Alert tone="error">{t("editor.messagesFailed")}</Alert> : null}
      {error ? <Alert tone="error">{error}</Alert> : null}
      {list.isSuccess && (list.data ?? []).length === 0 ? <p className="ed-muted">{t("editor.messagesEmpty")}</p> : null}
      {list.isSuccess && (list.data ?? []).length > 0 ? (
        <ul className="ed-list">
          {(list.data ?? []).map((item, index) => (
            <li key={item.itemId ?? index} className="ed-row">
              <div className="ed-row-main">
                <h3>{item.name}</h3>
                <p>{item.message}</p>
                <span className="ed-row-meta">
                  {item.email} {" · "} {t("editor.msg.arrived")} {sentAtDhaka(item.sentAt ?? item.createdDate)}
                </span>
              </div>
              <div className="ed-row-actions">
                <button
                  type="button"
                  className="ds-btn ds-btn-ghost ds-btn-sm"
                  onClick={() => void removeOne(item.itemId)}
                  disabled={remove.isPending}
                >
                  {t("editor.remove")}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
