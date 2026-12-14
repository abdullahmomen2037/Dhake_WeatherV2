import { useT } from "../../lib/i18n/LocalizationProvider";
import { useThemeMode } from "./themeMode";
import type { ThemeMode } from "./themeMode";

const MODES: ThemeMode[] = ["light", "dark", "auto"];

export function ThemeSwitch({ className = "" }: { className?: string }) {
  const { mode, setMode } = useThemeMode();
  const { t } = useT();

  return (
    <div className={`ds-theme-switch ${className}`.trim()} role="group" aria-label={t("theme.label")}>
      {MODES.map((entry, index) => (
        <button
          key={entry}
          type="button"
          className={mode === entry ? "ds-active" : undefined}
          aria-label={t(`theme.${entry}` as const)}
          aria-pressed={mode === entry}
          onClick={(event) => {
            event.stopPropagation();
            setMode(entry);
          }}
        >
          {index === 0 ? <SunIcon /> : index === 1 ? <MoonIcon /> : <AutoIcon />}
        </button>
      ))}
    </div>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function AutoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v16" />
      <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
    </svg>
  );
}
