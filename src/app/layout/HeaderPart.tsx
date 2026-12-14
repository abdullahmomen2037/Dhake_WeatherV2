import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { ThemeSwitch } from "./ThemeSwitch";
import "./HeaderPart.css";

type HeaderPartProps = {
  onNavigate?: (path: string) => void;
  activePath?: string;
};

/** A `ds-menu` that opens on click and closes on Escape, a click outside, or after choosing an item. */
function PagesMenu({ activePath, children }: { activePath: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (event: globalThis.MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest(".mh-narrow-row .ds-menu")) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  return (
    <details
      className="ds-menu"
      open={open}
      onToggle={(event) => setOpen((event.currentTarget as HTMLDetailsElement).open)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
      data-active={activePath}
    >
      <summary className="ds-menu-button" aria-label="Open the menu">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </summary>
      <div className="ds-menu-list">{children}</div>
    </details>
  );
}

export function HeaderPart({ onNavigate, activePath = "/" }: HeaderPartProps) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  const linkClass = (path: string) => (activePath === path ? "is-current" : undefined);

  return (
    <div className="studio-part-header" data-part-root="header" style={{ display: "contents" }}>
      <header className="mh-header" data-variant="visitor">
        <div className="ds-bar mh-bar">
          <div className="mh-masthead">
            <div className="mh-brand-slot ds-only-wide" aria-hidden="true" />
            <div className="mh-brand-slot">
              <a href="/" className="mh-name" data-goto="home" onClick={goTo("/")}>{t("site.name")}</a>
              <nav className="mh-links ds-only-wide" aria-label={t("footer.pages")}>
                <a href="/" data-goto="home" className={linkClass("/")} onClick={goTo("/")}>{t("nav.home")}</a>
                {" "}
                <a href="/about" data-goto="about" className={linkClass("/about")} onClick={goTo("/about")}>{t("nav.about")}</a>
                {" "}
                <a href="/contact" data-goto="contact" className={linkClass("/contact")} onClick={goTo("/contact")}>{t("nav.contact")}</a>
              </nav>
            </div>
            <div className="mh-switch-slot ds-only-wide">
              <ThemeSwitch />
            </div>
          </div>
          <div className="mh-rule" aria-hidden="true" />
          <div className="mh-narrow-row ds-only-narrow">
            <nav className="mh-narrow-links" aria-label={t("footer.pages")}>
              <a href="/" data-goto="home" className={linkClass("/")} onClick={goTo("/")}>{t("nav.home")}</a>
              {" "}
              <a href="/about" data-goto="about" className={linkClass("/about")} onClick={goTo("/about")}>{t("nav.about")}</a>
              {" "}
              <a href="/contact" data-goto="contact" className={linkClass("/contact")} onClick={goTo("/contact")}>{t("nav.contact")}</a>
            </nav>
            <PagesMenu activePath={activePath}>
              <a href="/" data-goto="home" onClick={goTo("/")}>{t("nav.home")}</a>
              {" "}
              <a href="/about" data-goto="about" onClick={goTo("/about")}>{t("nav.about")}</a>
              {" "}
              <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>{t("nav.contact")}</a>
              <ThemeSwitch />
            </PagesMenu>
          </div>
        </div>
      </header>
    </div>
  );
}
