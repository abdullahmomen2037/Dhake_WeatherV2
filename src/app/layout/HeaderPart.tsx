// Ported by Studio from the agreed design .studio/designs/parts/header.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./HeaderPart.css";

export function HeaderPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-part-header" data-part-root="header" style={{ display: "contents" }}>
      <header className="mh-header" data-variant="visitor">
        <div className="ds-bar mh-bar">
          <div className="mh-masthead">
            <span className="mh-brand-slot ds-only-wide" aria-hidden="true" />
            <div className="mh-brand-slot">
              <a href="/" className="mh-name" data-goto="home" data-sample="site.name" onClick={goTo("/")}>Dhaka Weather</a>
              <nav className="mh-links ds-only-wide" aria-label="Pages">
                <a href="/" data-goto="home" className="is-current" onClick={goTo("/")}>Home</a>
                {" "}
                <a href="/about" data-goto="about" onClick={goTo("/about")}>About</a>
                {" "}
                <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>Contact</a>
              </nav>
            </div>
            <div className="mh-switch-slot ds-only-wide">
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
          <div className="mh-rule" aria-hidden="true" />
          <div className="mh-narrow-row ds-only-narrow">
            <nav className="mh-narrow-links" aria-label="Pages">
              <a href="/" data-goto="home" className="is-current" onClick={goTo("/")}>Home</a>
              {" "}
              <a href="/about" data-goto="about" onClick={goTo("/about")}>About</a>
              {" "}
              <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>Contact</a>
            </nav>
            <details className="ds-menu">
              <summary className="ds-menu-button" aria-label="Open the menu">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </summary>
              <div className="ds-menu-list">
                <a href="/" data-goto="home" onClick={goTo("/")}>Home</a>
                {" "}
                <a href="/about" data-goto="about" onClick={goTo("/about")}>About</a>
                {" "}
                <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>Contact</a>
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
            </details>
          </div>
        </div>
      </header>
      <header className="mh-header" data-variant="editor" hidden>
        <div className="ds-bar mh-bar">
          <div className="mh-editor-bar">
            <a href="/announcements" className="mh-editor-name" data-goto="announcements" onClick={goTo("/announcements")}>Dhaka Weather</a>
            {" "}
            <span className="mh-editor-tag">Editors</span>
            <nav className="mh-editor-nav ds-only-wide" aria-label="Editors' area">
              <a href="/announcements" className="mh-editor-nav-item is-current" data-goto="announcements" onClick={goTo("/announcements")}>Announcements</a>
              {" "}
              <a href="/messages" className="mh-editor-nav-item" data-goto="messages" onClick={goTo("/messages")}>Messages</a>
            </nav>
            <div className="mh-editor-right">
              <details className="ds-menu">
                <summary className="ds-user" aria-label="Your account">
                  <span className="ds-avatar" data-sample="">NS</span>
                  {" "}
                  <span className="ds-user-text">
                    {" "}
                    <b className="ds-user-name" data-sample="me.name">Nusrat Sultana</b>
                    {" "}
                    <span className="ds-user-role" data-sample="me.role">Editor</span>
                    {" "}
                  </span>
                </summary>
                <div className="ds-menu-list">
                  <a href="/announcements" data-goto="announcements" onClick={goTo("/announcements")}>Announcements</a>
                  {" "}
                  <a href="/messages" data-goto="messages" onClick={goTo("/messages")}>Messages</a>
                  {" "}
                  <a href="/editor-sign-in" data-goto="editor-sign-in" onClick={goTo("/editor-sign-in")}>Sign out</a>
                </div>
              </details>
              <div className="ds-theme-switch ds-only-wide" role="group" aria-label="Colour mode">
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
              <details className="ds-menu ds-only-narrow">
                <summary className="ds-menu-button" aria-label="Open the menu">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                </summary>
                <div className="ds-menu-list">
                  <a href="/announcements" data-goto="announcements" onClick={goTo("/announcements")}>Announcements</a>
                  {" "}
                  <a href="/messages" data-goto="messages" onClick={goTo("/messages")}>Messages</a>
                  {" "}
                  <a href="/editor-sign-in" data-goto="editor-sign-in" onClick={goTo("/editor-sign-in")}>Sign out</a>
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
              </details>
            </div>
          </div>
          <div className="mh-rule" aria-hidden="true" />
        </div>
      </header>
    </div>
  );
}
