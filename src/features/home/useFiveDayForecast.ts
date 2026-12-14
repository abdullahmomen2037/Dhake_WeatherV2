import { useQuery } from "@tanstack/react-query";
import { blocksClient } from "../../lib/blocks/client";
import { DHAKA } from "./useTodayWeather";

/** One row of the strip under today's weather. Temperatures are whole degrees Celsius. */
export type ForecastDay = {
  day: string;
  date: string;
  sky: string;
  high: number;
  low: number;
};

export type ForecastEntry = {
  dt?: number;
  main?: { temp_max?: number; temp_min?: number };
  weather?: { description?: string; main?: string }[];
};

export type ForecastAnswer = { list?: ForecastEntry[] };

const PROXY_SLUG = "dhaka-weather";

/** The parts of a Dhaka date the strip shows, read like "Friday" and "16 May". */
function dhakaParts(unixSeconds: number) {
  const when = new Date(unixSeconds * 1000);
  return {
    weekday: new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Asia/Dhaka" }).format(when),
    monthDay: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "Asia/Dhaka" }).format(when),
    dateKey: new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Dhaka" }).format(when)
  };
}

/** Dhaka's calendar date today, as a sortable "2026-12-14" key. */
function dhakaTodayKey(now: number): string {
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Dhaka" }).format(new Date(now));
}

/**
 * Turns the five-day answer into tomorrow and the four days after it, in Dhaka dates.
 * The service's entries are three-hour steps; each becomes one day, and a day's high
 * and low are the highest high and lowest low across that day's steps.
 */
export function forecastDays(answer: ForecastAnswer, now: number): ForecastDay[] {
  const entries = (answer.list ?? []).filter((entry) => typeof entry.dt === "number");
  if (entries.length === 0) throw new Error("The forecast did not send any days.");
  const todayKey = dhakaTodayKey(now);
  const byDay = new Map<string, ForecastDay>();
  for (const entry of entries) {
    const { weekday, monthDay, dateKey } = dhakaParts(entry.dt as number);
    if (dateKey <= todayKey) continue;
    const high = entry.main?.temp_max;
    const low = entry.main?.temp_min;
    const sky = entry.weather?.[0]?.description ?? entry.weather?.[0]?.main;
    if (typeof high !== "number" || typeof low !== "number" || !sky) continue;
    const roundHigh = Math.round(high);
    const roundLow = Math.round(low);
    const existing = byDay.get(dateKey);
    if (existing) {
      existing.high = Math.max(existing.high, roundHigh);
      existing.low = Math.min(existing.low, roundLow);
    } else {
      const capitalised = sky.charAt(0).toUpperCase() + sky.slice(1);
      byDay.set(dateKey, { date: monthDay, day: weekday, high: roundHigh, low: roundLow, sky: capitalised });
    }
  }
  return Array.from(byDay.keys())
    .sort()
    .slice(0, 5)
    .map((key) => byDay.get(key) as ForecastDay);
}

/** Reads Dhaka's five-day forecast through the Blocks proxy on every visit to Home. */
export function useFiveDayForecast() {
  return useQuery({
    queryFn: () =>
      blocksClient.logic.proxy.request<ForecastAnswer>(PROXY_SLUG, {
        method: "GET",
        path: "forecast",
        query: { lat: DHAKA.lat, lon: DHAKA.lon, units: "metric", cnt: 40 }
      }),
    queryKey: ["weather", "five-day"],
    retry: 0,
    staleTime: 0,
    refetchOnMount: "always"
  });
}

export type ForecastState =
  | { state: "ready"; days: ForecastDay[] }
  | { state: "unavailable" };

/** The forecast state the check below can drive without a network: the same rules, one answer. */
export function forecastStateOf(answer: ForecastAnswer | undefined, failed: boolean, now: number): ForecastState {
  if (failed || !answer) return { state: "unavailable" };
  try {
    const days = forecastDays(answer, now);
    if (days.length < 5) return { state: "unavailable" };
    return { state: "ready", days };
  } catch {
    return { state: "unavailable" };
  }
}

/** The forecast state the screen shows, read through the proxy. */
export function useFiveDayForecastState(): ForecastState {
  const forecast = useFiveDayForecast();
  const answer = forecast.data as ForecastAnswer | undefined;
  return forecastStateOf(answer, forecast.isError || (!forecast.isLoading && !answer), Date.now());
}
