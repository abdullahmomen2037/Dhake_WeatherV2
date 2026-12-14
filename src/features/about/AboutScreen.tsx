import { ArrowLeft } from "lucide-react";
import type { MouseEvent } from "react";
import { FooterPart } from "../../app/layout/FooterPart";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import "./AboutScreen.css";

function visit(path: string, onNavigate?: (path: string) => void) {
  return (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
}

export function AboutScreen({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { t } = useT();

  return (
    <div className="studio-screen-about" style={{ display: "contents" }}>
      <main data-screen="about" className="ab-root">
        <HeaderPart activePath="/about" onNavigate={onNavigate} />
        <div className="ds-page ab-body">
          <div className="ab-rubric">{t("about.rubric")}</div>
          <div className="ab-columns">
            <h1 className="ab-title">{t("about.title")}</h1>
            <p className="ab-lede">{t("about.lede")}</p>
            <div className="ab-text">
              <p>{t("about.para1")}</p>
              <p>{t("about.para2")}</p>
              <p className="ab-link-line">
                <a href="/contact" className="ab-link" data-goto="contact" onClick={visit("/contact", onNavigate)}>
                  {t("about.contactLine")}
                </a>
              </p>
              <a href="/" className="ab-back" data-goto="home" onClick={visit("/", onNavigate)}>
                <ArrowLeft size={16} aria-hidden="true" /> {t("nav.home")}
              </a>
            </div>
          </div>
        </div>
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
