// Ported by Studio from the agreed design .studio/designs/screens/home.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { FooterPart } from "../../app/layout/FooterPart";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { dhakaTime, useTodayWeatherState } from "./useTodayWeather";
import { useFiveDayForecastState } from "./useFiveDayForecast";
import { runningFromAnswer, untilLine, useAnnouncements } from "../announcements/announcementsApi";
import "./HomeScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type HomeScreenSituation = "normal" | "error";

type HomeScreenProps = {
  situation?: HomeScreenSituation;
  onNavigate?: (path: string) => void;
};

/** A `ds-menu` that closes on Escape and on a click outside its own open list. */
function HomeMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onDocClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest(".hm-masthead-top .ds-menu")) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);
  return (
    <details
      className="ds-menu ds-only-narrow"
      open={open}
      onToggle={(event) => setOpen((event.currentTarget as HTMLDetailsElement).open)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      {children}
    </details>
  );
}

export function HomeScreen({ situation = "normal", onNavigate }: HomeScreenProps) {
  const { t } = useT();
  const goTo = (path: string) => (event: React.MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  const weather = useTodayWeatherState();
  // A reading the visitor cannot get is shown as the agreed unavailable message.
  const error = situation === "error" || weather.state === "unavailable";
  const reading = weather.state === "ready" ? weather.reading : undefined;
  const forecast = useFiveDayForecastState();
  const announcementsQuery = useAnnouncements();
  const announcements = runningFromAnswer(
    announcementsQuery.data,
    announcementsQuery.isError || (!announcementsQuery.isLoading && !announcementsQuery.data),
    new Date()
  );

  return (
    <div className="studio-screen-home" style={{ display: "contents" }}>
      <main data-screen="home" className="hm-root">
        <HeaderPart activePath="/" onNavigate={onNavigate} />
        <div>
          {error ? (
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
                    <h2 className="ds-h2">{t("weather.unavailable")}</h2>
                    <p className="ds-muted">{t("weather.forecastUnavailable")}</p>
                  </div>
                </div>
              </div>
            </section>
          ) : null}
          {!error ? (
            <div className="ds-page hm-masthead" style={{ paddingBottom: "0" }}>
              <div className="hm-masthead-top">
                <HomeMenu>
                  <summary className="ds-menu-button" aria-label="Open the menu">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                  </summary>
                  <div className="ds-menu-list">
                    <a href="/" data-goto="home" onClick={goTo("/")}>{t("nav.home")}</a>
                    {" "}
                    <a href="/about" data-goto="about" onClick={goTo("/about")}>{t("nav.about")}</a>
                    {" "}
                    <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>{t("nav.contact")}</a>
                      </div>
                </HomeMenu>
              </div>
              <div className="hm-title-wrap">
                <a href="/" className="hm-brand-name" data-goto="home" onClick={goTo("/")}>{t("site.nameFirst")}<span>,</span> {t("site.nameRest")}</a>
              </div>
              <hr className="hm-rule-double" />
              <nav className="hm-nav" aria-label={t("footer.pages")}>
                <a href="/" className="hm-nav-active" data-goto="home" aria-current="page" onClick={goTo("/")}>{t("nav.home")}</a>
                {" "}
                <a href="/about" data-goto="about" onClick={goTo("/about")}>{t("nav.about")}</a>
                {" "}
                <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>{t("nav.contact")}</a>
              </nav>
            </div>
          ) : null}
          <div className="ds-page hm-lede" style={{ paddingTop: "0" }}>
            <div className="hm-rubric hm-issue">{t("home.issue")}</div>
            <div>
              <h1 className="ds-h1"><span className="hm-drop" aria-hidden="true">D</span>{t("home.headline")}</h1>
              <p className="hm-standfirst">{t("home.standfirst")}</p>
            </div>
          </div>
          <div className="ds-page hm-weather">
            <div className="hm-rubric hm-rubric-forecast">{t("home.rubric.forecast")}</div>
            <div className="hm-weather-body">
              <div>
                <div className="hm-temp-block">
                  <div className="hm-temp">{reading ? reading.temperature : t("weather.temperature")}<sup>{t("weather.unitTemp")}</sup></div>
                  <div className="hm-sky">{reading ? reading.sky : t("weather.sky")} <small>{t("weather.place")}</small></div>
                </div>
                <div className="hm-facts">
                  <div className="hm-fact">
                    <div className="hm-fact-label">{t("weather.feelsLike")}</div>
                    <div className="hm-fact-value">{reading ? reading.feelsLike : t("weather.feels")}<span>{t("weather.unitTemp")}</span></div>
                  </div>
                  <div className="hm-fact">
                    <div className="hm-fact-label">{t("weather.humidity")}</div>
                    <div className="hm-fact-value">{reading ? reading.humidity : t("weather.humidityValue")}<span>{t("weather.unitHumidity")}</span></div>
                  </div>
                  <div className="hm-fact">
                    <div className="hm-fact-label">{t("weather.wind")}</div>
                    <div className="hm-fact-value">{reading ? reading.windKmh : t("weather.windValue")}<span>{t("weather.unitWind")}</span></div>
                  </div>
                </div>
                <p className="hm-updated">{t("home.updated")} <b>{reading ? dhakaTime(reading.observedAt) : t("weather.readAt")}</b>, {t("home.updatedSuffix")}</p>
              </div>
              <figure className="hm-plate-wrap">
                <svg className="hm-plate" viewBox="0 0 300 180" role="img" aria-label={t("home.plate.alt")}>
                  {" "}
                  <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55">
                    {" "}
                    <circle cx="248" cy="40" r="18" />
                    {" "}
                    <circle cx="248" cy="40" r="27" />
                  </g>
                  {" "}
                  <g fill="none" stroke="currentColor" strokeWidth="1.4">
                    {" "}
                    <path d="M40 92c0-15 12-26 27-26 4-13 16-22 30-22 17 0 31 12 33 28 12 2 20 12 20 24H48c-5 0-8-2-8-4Z" />
                    {" "}
                    <path d="M150 60c0-11 9-20 20-20 3-9 12-16 22-16 12 0 23 9 24 21 9 2 15 9 15 17h-81Z" />
                  </g>
                  {" "}
                  <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5">
                    {" "}
                    <path d="M20 140h260M20 152h260M20 164h180" />
                  </g>
                  {" "}
                  <g stroke="currentColor" strokeWidth="1.2" opacity="0.85" fill="none" strokeLinecap="square">
                    {" "}
                    <path d="M56 118v14M66 112v20M76 116v16M86 110v22" />
                  </g>
                  {" "}
                </svg>
                <figcaption className="hm-plate-cap">{t("home.plate.caption")}</figcaption>
              </figure>
            </div>
          </div>
          {announcements.state === "ready" && announcements.items.length > 0 ? (
            <div className="ds-page hm-announce">
              <div className="hm-rubric">{t("announce.rubric")}</div>
              <div className="hm-announce-body">
                {announcements.items.map((note, index) => (
                  <div key={note.itemId ?? index} className="hm-note">
                    <div className="hm-note-head">
                      <h3>{note.title}</h3>
                      {note.endsOn ? <span className="hm-note-when">{t("announce.until")} {untilLine(note.endsOn)}</span> : null}
                    </div>
                    <p>{note.message}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          <div className="ds-page hm-forecast">
            <div className="hm-rubric">{t("home.forecast.title")}</div>
            <div className="hm-forecast-body">
              <h2>{t("home.forecast.title")}</h2>
              <p className="hm-forecast-sub">{t("home.forecast.sub")}</p>
              {forecast.state === "ready" ? (
                <div className="hm-days">
                  {forecast.days.map((day) => (
                    <div key={`${day.day}-${day.date}`} className="hm-day">
                      <div className="hm-day-name"><span>{day.day}</span><small>{day.date}</small></div>
                      <div className="hm-day-sky">{day.sky}</div>
                      <div className="hm-day-temp"><b>{day.high}{t("weather.unitTemp")}</b><span>{day.low}{t("weather.unitTemp")}</span></div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="hm-forecast-sub" data-state="error">{t("weather.forecastUnavailable")}</p>
              )}
            </div>
          </div>
          <div className="hm-foot-wrap" style={{ paddingBottom: "calc(24px * var(--space-scale, 1))" }} />
        </div>
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
