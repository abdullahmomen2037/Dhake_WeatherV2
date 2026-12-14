import { useState } from "react";
import type { MouseEvent } from "react";
import { FooterPart } from "../../app/layout/FooterPart";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { isMessageValid, MESSAGE_LIMITS, sendContactMessage } from "./contactApi";
import "./ContactScreen.css";

function visit(path: string, onNavigate?: (path: string) => void) {
  return (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
}

/** The visitor's Contact page: the form they send one message with, and the confirmation once it is kept. */
export function ContactScreen({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { t } = useT();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "saved" | "invalid" | "failed">("idle");

  const values = { name, email, message };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!isMessageValid(values)) {
      setState("invalid");
      return;
    }
    setState("sending");
    try {
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        sentAt: new Date().toISOString()
      });
      setName("");
      setEmail("");
      setMessage("");
      setState("saved");
    } catch (caught) {
      console.error("Contact message could not be sent", caught);
      setState("failed");
    }
  }

  return (
    <div className="studio-screen-contact" style={{ display: "contents" }}>
      <main data-screen="contact" className="ct-root">
        <HeaderPart activePath="/contact" onNavigate={onNavigate} />
        <div className="ds-page ct-body">
          <div className="ct-rubric">{t("contact.rubric")}</div>
          <div className="ct-columns">
            <h1 className="ct-title">{t("contact.title")}</h1>
            <p className="ct-lede">{t("contact.lede")}</p>

            {state === "saved" ? (
              <p className="ct-saved" role="status">{t("contact.saved")}</p>
            ) : (
              <form className="ct-form" onSubmit={submit} noValidate>
                <label className="ds-field">
                  <span>{t("contact.field.name")}</span>
                  <input
                    className="ds-input"
                    value={name}
                    maxLength={MESSAGE_LIMITS.name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <label className="ds-field">
                  <span>{t("contact.field.email")}</span>
                  <input
                    className="ds-input"
                    type="email"
                    value={email}
                    maxLength={MESSAGE_LIMITS.email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <label className="ds-field">
                  <span>{t("contact.field.message")}</span>
                  <textarea
                    className="ds-textarea"
                    rows={5}
                    value={message}
                    maxLength={MESSAGE_LIMITS.message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                </label>
                {state === "invalid" ? <p className="ct-error" role="alert">{t("contact.invalid")}</p> : null}
                {state === "failed" ? <p className="ct-error" role="alert">{t("contact.failed")}</p> : null}
                <div className="ct-actions">
                  <button type="submit" className="ds-btn" disabled={state === "sending"}>
                    {state === "sending" ? t("contact.sending") : t("contact.send")}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}

export { visit };
