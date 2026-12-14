import { useQuery } from "@tanstack/react-query";
import { LogIn } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../app/providers/AuthProvider";
import { ThemeSwitch } from "../../app/layout/ThemeSwitch";
import { blocksClient } from "../../lib/blocks/client";
import { isLoginConfigured } from "../../lib/blocks/config";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";

/** Reads the project's sign-up setting at runtime; while it is on, the one sign-in button says so. */
function useSignUpOn(): boolean {
  const query = useQuery({
    queryFn: () => blocksClient.iam.signupSettings.get(),
    queryKey: ["iam", "signup-settings"],
    staleTime: 5 * 60_000
  });
  const settings = query.data ?? {};
  return Boolean(settings.isSignUpEnable || settings.isEmailPasswordSignUpEnabled);
}

export function LoginPage({ returnTo }: { returnTo?: string }) {
  const { login } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const { t } = useT();
  const configured = isLoginConfigured();
  const signUpOn = useSignUpOn();

  async function handleLogin() {
    setError(undefined);
    setPending(true);
    try {
      await login(returnTo);
    } catch (caught) {
      // Starting the hosted sign-in failed (network, configuration, gateway): say so
      // plainly and keep the real reason in the console.
      console.error("Sign-in could not be opened", caught);
      setError(t("auth.couldNotOpen"));
      setPending(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">{t("app.name")}</div>
        <h2>{t("auth.welcome")}</h2>
        <p>{t("auth.subtitle")}</p>
        {!configured ? (
          <Alert tone="warn">{t("auth.notConfigured")}</Alert>
        ) : null}
        {error ? <Alert tone="error">{error}</Alert> : null}
        <button className="primary-button auth-submit" disabled={!configured || pending} onClick={handleLogin}>
          <LogIn size={18} /> {pending ? t("auth.redirecting") : signUpOn ? t("auth.continueOrCreate") : t("auth.continue")}
        </button>
        <div className="auth-foot">
          <a href="/" onClick={(event) => { event.preventDefault(); window.location.assign("/"); }}>{t("notFound.home")}</a>
          <ThemeSwitch />
        </div>
      </div>
    </div>
  );
}
