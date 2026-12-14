// Ported by Studio from the agreed design .studio/designs/screens/home.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import "./HomeScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type HomeScreenSituation = "normal" | "error";

export function HomeScreen({ situation = "normal", onNavigate }: { situation?: HomeScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-home" style={{ display: "contents" }}>
      <main data-screen="home" className="hm-root">
        <HeaderPart onNavigate={onNavigate} />
        <div>
          {situation === "error" ? (
            <section data-state="error">
              <div className="ds-page" style={{ paddingTop: "calc(48px * var(--space-scale, 1))", paddingBottom: "calc(48px * var(--space-scale, 1))" }}>
                <hr className="hm-rule-double" />
                <div className="ds-row" style={{ marginTop: "calc(24px * var(--space-scale, 1))", alignItems: "flex-start", gap: "calc(16px * var(--space-scale, 1))" }}>
                  <div className="ds-empty-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M12 3v10M12 17h.01" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </div>
                  <div className="ds-stack-tight">
                    <h2 className="ds-h2">Dhaka's weather isn't available right now. Please look again in a few minutes.</h2>
                    <p className="ds-muted">The forecast isn't available right now.</p>
                  </div>
                </div>
              </div>
            </section>
          ) : null}
          {situation !== "error" ? (
            <div className="ds-page hm-masthead" style={{ paddingBottom: "0" }}>
              <div className="hm-masthead-top">
                <div className="ds-theme-switch ds-only-wide" role="group" aria-label="Colour mode">
                  <button className="ds-active" aria-label="Light">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label="Dark">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label="Auto">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 4v16" />
                      <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
                <details className="ds-menu ds-only-narrow">
                  <summary className="ds-menu-button" aria-label="Open the menu">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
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
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                        </svg>
                      </button>
                      {" "}
                      <button aria-label="Dark">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                        </svg>
                      </button>
                      {" "}
                      <button aria-label="Auto">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                          <circle cx="12" cy="12" r="8" />
                          <path d="M12 4v16" />
                          <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </details>
              </div>
              <div className="hm-title-wrap">
                <a href="/" className="hm-brand-name" data-goto="home" onClick={goTo("/")}>Dhaka<span>,</span> Weather</a>
              </div>
              <hr className="hm-rule-double" />
              <nav className="hm-nav" aria-label="Pages">
                <a href="/" className="hm-nav-active" data-goto="home" aria-current="page" onClick={goTo("/")}>Home</a>
                {" "}
                <a href="/about" data-goto="about" onClick={goTo("/about")}>About</a>
                {" "}
                <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>Contact</a>
              </nav>
            </div>
          ) : null}
          <div className="ds-page hm-lede" style={{ paddingTop: "0" }}>
            <div className="hm-rubric">No. 1 · Dhaka</div>
            <div>
              <h1 className="ds-h1"><span className="hm-drop" aria-hidden="true">D</span>haka weather, right now</h1>
              <p className="hm-standfirst">Today's weather for Dhaka, Bangladesh, in Celsius.</p>
            </div>
          </div>
          <div className="ds-page hm-weather">
            <div className="hm-rubric">The forecast</div>
            <div className="hm-weather-body">
              <div>
                <div className="hm-temp-block">
                  <div className="hm-temp" data-sample="Today's weather.temperature">31<sup>°C</sup></div>
                  <div className="hm-sky" data-sample="Today's weather.sky">Cloudy <small>Dhaka, Asia/Dhaka</small></div>
                </div>
                <div className="hm-facts">
                  <div className="hm-fact">
                    <div className="hm-fact-label">Feels like</div>
                    <div className="hm-fact-value" data-sample="Today's weather.feels like">36<span>°C</span></div>
                  </div>
                  <div className="hm-fact">
                    <div className="hm-fact-label">Humidity</div>
                    <div className="hm-fact-value" data-sample="Today's weather.humidity">78<span>%</span></div>
                  </div>
                  <div className="hm-fact">
                    <div className="hm-fact-label">Wind</div>
                    <div className="hm-fact-value" data-sample="Today's weather.wind">12<span>km/h</span></div>
                  </div>
                </div>
                <p className="hm-updated">Updated <b data-sample="Today's weather.read at">3:40 pm</b>, Dhaka time</p>
              </div>
              <figure className="hm-plate-wrap">
                <svg className="hm-plate" viewBox="0 0 300 180" role="img" aria-label="A toned ink drawing of clouds over Dhaka">
                  {" "}
                  <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55">
                    {" "}
                    <circle cx="248" cy="40" r="18" />
                    {" "}
                    <circle cx="248" cy="40" r="27" />
                    {" "}
                  </g>
                  {" "}
                  <g fill="none" stroke="currentColor" strokeWidth="1.4">
                    {" "}
                    <path d="M40 92c0-15 12-26 27-26 4-13 16-22 30-22 17 0 31 12 33 28 12 2 20 12 20 24H48c-5 0-8-2-8-4Z" />
                    {" "}
                    <path d="M150 60c0-11 9-20 20-20 3-9 12-16 22-16 12 0 23 9 24 21 9 2 15 9 15 17h-81Z" />
                    {" "}
                  </g>
                  {" "}
                  <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5">
                    {" "}
                    <path d="M20 140h260M20 152h260M20 164h180" />
                    {" "}
                  </g>
                  {" "}
                  <g stroke="currentColor" strokeWidth="1.2" opacity="0.85" fill="none" strokeLinecap="square">
                    {" "}
                    <path d="M56 118v14M66 112v20M76 116v16M86 110v22" />
                    {" "}
                  </g>
                  {" "}
                </svg>
                <figcaption className="hm-plate-cap">Fine cloud over Dhaka this afternoon, drawn in ink: a soft grey sky with a light wind.</figcaption>
              </figure>
            </div>
          </div>
          <div className="ds-page hm-announce">
            <div className="hm-rubric">Announcements</div>
            <div className="hm-announce-body">
              <div className="hm-note" data-sample="Announcement#1">
                <div className="hm-note-head">
                  <h3 data-sample="Announcement#1.title">Heat advisory</h3>
                  <span className="hm-note-when" data-sample="Announcement#1.dates">Until 18 May</span>
                </div>
                <p data-sample="Announcement#1.message">Temperatures reach the high thirties this week. Drink water, keep to the shade between noon and four, and check on older neighbours.</p>
              </div>
              <div className="hm-note" data-sample="Announcement#2">
                <div className="hm-note-head">
                  <h3 data-sample="Announcement#2.title">Afternoon showers expected</h3>
                  <span className="hm-note-when" data-sample="Announcement#2.dates">Until 16 May</span>
                </div>
                <p data-sample="Announcement#2.message">Short, heavy showers are likely after three in the afternoon through Thursday. Carry an umbrella and allow extra time for the roads.</p>
              </div>
            </div>
          </div>
          <div className="ds-page hm-forecast">
            <div className="hm-rubric">Next 5 days</div>
            <div className="hm-forecast-body">
              <h2>Next 5 days</h2>
              <p className="hm-forecast-sub">Tomorrow and the four days that follow, highs and lows in Celsius.</p>
              <div className="hm-days">
                <div className="hm-day" data-sample="Day#1">
                  <div className="hm-day-name">
                    <span data-sample="Day#1.day">Friday</span>
                    <small data-sample="Day#1.date">16 May</small>
                  </div>
                  <div className="hm-day-sky" data-sample="Day#1.sky">Showers, heavy at times</div>
                  <div className="hm-day-temp">
                    <b data-sample="Day#1.high">33°</b>
                    <span data-sample="Day#1.low">26°</span>
                  </div>
                </div>
                <div className="hm-day" data-sample="Day#2">
                  <div className="hm-day-name">
                    <span data-sample="Day#2.day">Saturday</span>
                    <small data-sample="Day#2.date">17 May</small>
                  </div>
                  <div className="hm-day-sky" data-sample="Day#2.sky">Partly cloudy</div>
                  <div className="hm-day-temp">
                    <b data-sample="Day#2.high">35°</b>
                    <span data-sample="Day#2.low">27°</span>
                  </div>
                </div>
                <div className="hm-day" data-sample="Day#3">
                  <div className="hm-day-name">
                    <span data-sample="Day#3.day">Sunday</span>
                    <small data-sample="Day#3.date">18 May</small>
                  </div>
                  <div className="hm-day-sky" data-sample="Day#3.sky">Sunny</div>
                  <div className="hm-day-temp">
                    <b data-sample="Day#3.high">37°</b>
                    <span data-sample="Day#3.low">28°</span>
                  </div>
                </div>
                <div className="hm-day" data-sample="Day#4">
                  <div className="hm-day-name">
                    <span data-sample="Day#4.day">Monday</span>
                    <small data-sample="Day#4.date">19 May</small>
                  </div>
                  <div className="hm-day-sky" data-sample="Day#4.sky">Cloudy</div>
                  <div className="hm-day-temp">
                    <b data-sample="Day#4.high">34°</b>
                    <span data-sample="Day#4.low">26°</span>
                  </div>
                </div>
                <div className="hm-day" data-sample="Day#5">
                  <div className="hm-day-name">
                    <span data-sample="Day#5.day">Tuesday</span>
                    <small data-sample="Day#5.date">20 May</small>
                  </div>
                  <div className="hm-day-sky" data-sample="Day#5.sky">Thunderstorms in the afternoon</div>
                  <div className="hm-day-temp">
                    <b data-sample="Day#5.high">32°</b>
                    <span data-sample="Day#5.low">25°</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hm-foot-wrap" style={{ paddingBottom: "calc(24px * var(--space-scale, 1))" }} />
        </div>
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
