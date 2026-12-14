import { useT } from "../../lib/i18n/LocalizationProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useT();
  return (
    <div className="shell">
      <div className="content">
        <header className="topbar">
          <div className="breadcrumb">{t("app.name")}</div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
