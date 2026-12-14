import { useQuery } from "@tanstack/react-query";
import { blocksClient } from "../../lib/blocks/client";

export type TodayWeather = {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windKmh: number;
  sky: string;
  observedAt: Date;
};

export type WeatherAnswer = {
  main?: { temp?: number; feels_like?: number; humidity?: number };
  wind?: { speed?: number };
  weather?: { description?: string; main?: string }[];
  dt?: number;
};

const PROXY_SLUG = "dhaka-weather";
export const DHAKA = { lat: 23.8103, lon: 90.4125 };

function readWeather(answer: WeatherAnswer): TodayWeather {
  const main = answer.main ?? {};
  const wind = answer.wind ?? {};
  const sky = answer.weather?.[0]?.description ?? answer.weather?.[0]?.main;
  if (typeof main.temp !== "number" || !sky) {
    throw new Error("The weather service did not send a reading.");
  }
  return {
    temperature: Math.round(main.temp),
    feelsLike: Math.round(typeof main.feels_like === "number" ? main.feels_like : main.temp),
    humidity: Math.round(main.humidity ?? 0),
    windKmh: Math.round((wind.speed ?? 0) * 3.6),
    sky: sky.charAt(0).toUpperCase() + sky.slice(1),
    observedAt: new Date((answer.dt ?? Date.now() / 1000) * 1000)
  };
}

/** Reads Dhaka's weather now through the Blocks proxy, every time the visitor opens or reloads Home. */
export function useTodayWeather() {
  return useQuery({
    queryFn: async () =>
      readWeather(
        await blocksClient.logic.proxy.request<WeatherAnswer>(PROXY_SLUG, {
          method: "GET",
          path: "weather",
          query: { lat: DHAKA.lat, lon: DHAKA.lon, units: "metric" }
        })
      ),
    queryKey: ["weather", "today"],
    retry: 0,
    staleTime: 0,
    refetchOnMount: "always"
  });
}

/** The time a reading was taken, read as Dhaka time (Asia/Dhaka), like "3:40 pm". */
export function dhakaTime(when: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka"
  }).format(when).toLowerCase().replace(/\s/g, " ");
}

export type TodayWeatherState =
  | { state: "ready"; reading: TodayWeather }
  | { state: "unavailable" };

/** A reading the check below can drive without a network: the same rules, one answer. */
export function weatherStateOf(
  answer: WeatherAnswer | undefined,
  failed: boolean
): TodayWeatherState {
  if (failed || !answer) return { state: "unavailable" };
  try {
    return { state: "ready", reading: readWeather(answer) };
  } catch {
    return { state: "unavailable" };
  }
}

/** The weather state the screen shows, read through the proxy. */
export function useTodayWeatherState(): TodayWeatherState {
  const weather = useTodayWeather();
  const answer = weather.data as WeatherAnswer | undefined;
  return weatherStateOf(answer, weather.isError || (!weather.isLoading && !answer));
}
