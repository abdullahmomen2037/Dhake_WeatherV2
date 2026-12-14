// Ported by Studio from the agreed design .studio/designs/parts/footer.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { ThemeSwitch } from "./ThemeSwitch";
import "./FooterPart.css";

export function FooterPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-part-footer" data-part-root="footer" style={{ display: "contents" }}>
      <footer className="mf-footer" data-variant="visitor">
        <div className="ds-bar mf-bar">
          <div>
            <div className="mf-name">{t("site.name")}</div>
            <p className="mf-line">{t("footer.line")}</p>
          </div>
          <div>
            <div className="mf-label">{t("footer.pages")}</div>
            <div className="mf-links">
              <a href="/" data-goto="home" onClick={goTo("/")}>{t("nav.home")}</a>
              {" "}
              <a href="/about" data-goto="about" onClick={goTo("/about")}>{t("nav.about")}</a>
              {" "}
              <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>{t("nav.contact")}</a>
            </div>
          </div>
          <div>
            <div className="mf-label">{t("footer.source.label")}</div>
            <p className="mf-line">{t("footer.source.line")}</p>
          </div>
        </div>
        <div className="ds-bar" style={{ paddingTop: "0", paddingBottom: "0" }}>
          <div className="mf-end">
            <span>{t("footer.time")}</span>
            <ThemeSwitch />
          </div>
        </div>
      </footer>
    </div>
  );
}
