// Ported by Studio from the agreed design .studio/designs/parts/footer.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./FooterPart.css";

export function FooterPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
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
            <div className="mf-name" data-sample="site.name">Dhaka Weather</div>
            <p className="mf-line">Today's weather for Dhaka, Bangladesh, in Celsius, with the next five days and notes from the team.</p>
          </div>
          <div>
            <div className="mf-label">Pages</div>
            <div className="mf-links">
              <a href="/" data-goto="home" onClick={goTo("/")}>Home</a>
              {" "}
              <a href="/about" data-goto="about" onClick={goTo("/about")}>About</a>
              {" "}
              <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>Contact</a>
            </div>
          </div>
          <div>
            <div className="mf-label">Where the weather comes from</div>
            <p className="mf-line">Readings come from a weather service and are shown in Dhaka time. Temperatures are in Celsius and wind in kilometres per hour.</p>
          </div>
        </div>
        <div className="ds-bar" style={{ paddingTop: "0", paddingBottom: "0" }}>
          <div className="mf-end">
            <span>Every reading in Dhaka time, Asia/Dhaka</span>
            <div className="ds-theme-switch" role="group" aria-label="Colour mode">
              <button className="ds-active" aria-label="Light">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              </button>
              {" "}
              <button aria-label="Dark">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                </svg>
              </button>
              {" "}
              <button aria-label="Auto">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 4v16" />
                  <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
      <footer className="mf-footer" data-variant="editor" hidden>
        <div className="ds-bar">
          <div className="mf-editor-bar">
            <span>Dhaka Weather, editors' area. Only the site's editors can open it.</span>
            {" "}
            <span>Signed in as <b data-sample="me.name">Nusrat Sultana</b></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
