import { useEffect } from "react";
import type { ReactNode } from "react";
import { useAuth } from "../providers/AuthProvider";
import { LoadingScreen } from "../../shared/ui/LoadingScreen";
import { useEditorAccess } from "../../features/editor/useEditorAccess";
import { useT } from "../../lib/i18n/LocalizationProvider";
import "../../features/editor/EditorScreen.css";

type EditorGuardProps = {
  children: ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
};

/**
 * Guards every path under /editor: a signed-out visitor is sent to the sign-in page and
 * brought back here; anyone signed in without the Editor role sees the plain not-allowed note.
 */
export function RequireEditor({ children, currentPath, onNavigate }: EditorGuardProps) {
  const { status } = useAuth();
  const access = useEditorAccess();
  const { t } = useT();

  useEffect(() => {
    if (status === "unauthenticated") {
      onNavigate(`/login?returnTo=${encodeURIComponent(currentPath)}`);
    }
  }, [currentPath, onNavigate, status]);

  if (status === "unauthenticated") return <LoadingScreen />;
  if (status !== "authenticated" || access === "loading") return <LoadingScreen />;
  if (access === "refused") return <p className="ed-notice">{t("editor.accessFailed")}</p>;
  if (access === "not-editor") return <p className="ed-notice">{t("editor.notAllowed")}</p>;
  return <>{children}</>;
}
