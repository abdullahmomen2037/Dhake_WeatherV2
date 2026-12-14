import { useState } from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "../../app/providers/AuthProvider";
import { ThemeSwitch } from "../../app/layout/ThemeSwitch";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { AnnouncementsSection } from "../announcements/AnnouncementsSection";
import { MessagesSection } from "../announcements/MessagesSection";
import { useEditorAccess } from "./useEditorAccess";
import "./EditorScreen.css";

type Tab = "announcements" | "messages";

/** The editors' area at /editor. The router only sends people here once they are signed in. */
export function EditorScreen({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { t } = useT();
  const { logout } = useAuth();
  const access = useEditorAccess();
  const [tab, setTab] = useState<Tab>("announcements");

  async function signOut() {
    await logout();
    onNavigate("/login");
  }

  return (
    <div className="ed-root">
      <header className="ed-top">
        <a href="/editor" className="ed-brand" onClick={(event) => { event.preventDefault(); onNavigate("/editor"); }}>
          {t("app.name")} <span>{t("editor.areaName")}</span>
        </a>
        <div className="ed-top-actions">
          <ThemeSwitch />
          <button type="button" className="ds-btn ds-btn-ghost ds-btn-sm" onClick={() => void signOut()}>
            <LogOut size={16} aria-hidden="true" /> {t("nav.logout")}
          </button>
        </div>
      </header>

      <main className="ds-page">
        {access === "loading" ? <p className="ed-muted">{t("common.loading")}</p> : null}
        {access === "refused" ? <p className="ed-muted">{t("editor.accessFailed")}</p> : null}
        {access === "not-editor" ? <p className="ed-notice">{t("editor.notAllowed")}</p> : null}
        {access === "editor" ? (
          <>
            <nav className="ed-tabs" aria-label={t("editor.areaName")}>
              <button type="button" className={tab === "announcements" ? "ed-tab ed-tab-active" : "ed-tab"} onClick={() => setTab("announcements")}>
                {t("editor.announcements")}
              </button>
              <button type="button" className={tab === "messages" ? "ed-tab ed-tab-active" : "ed-tab"} onClick={() => setTab("messages")}>
                {t("editor.messages")}
              </button>
            </nav>
            {tab === "announcements" ? <AnnouncementsSection /> : <MessagesSection />}
          </>
        ) : null}
      </main>
    </div>
  );
}
