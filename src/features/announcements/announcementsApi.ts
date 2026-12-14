import { useQuery } from "@tanstack/react-query";
import type { BlocksApiError } from "@seliseblocks/client";
import { blocksClient } from "../../lib/blocks/client";

/** One announcement as the team keeps it: a title, a message and the days it runs. */
export type Announcement = {
  itemId?: string;
  title?: string;
  message?: string;
  startsOn?: string;
  endsOn?: string;
  published?: boolean;
  createdDate?: string;
};

export type AnnouncementInput = {
  title: string;
  message: string;
  startsOn: string;
  endsOn: string;
  published: boolean;
};

const announcements = blocksClient.data.collection<Announcement>("Announcement", {
  fields: ["title", "message", "startsOn", "endsOn", "published", "createdDate"]
});

type GatewayAnswer = {
  errors?: unknown;
  acknowledged?: boolean;
  data?: unknown;
};

/** A gateway save can answer 200 and still refuse: throw with the reason so no screen reports it as saved. */
function ensureSaved(answer: GatewayAnswer): void {
  const refused = answer.errors && (Array.isArray(answer.errors) ? answer.errors.length > 0 : Boolean(answer.errors));
  if (refused) {
    const first = Array.isArray(answer.errors) ? answer.errors[0] : answer.errors;
    const message = typeof first === "string" ? first : (first as { message?: string })?.message;
    throw new Error(message || "The announcement could not be saved.");
  }
  if (answer.acknowledged === false) throw new Error("The announcement could not be saved.");
}

type ListAnswer = {
  data?: { getAnnouncements?: { items?: Announcement[] } };
  errors?: unknown;
};

async function listAnnouncements(): Promise<Announcement[]> {
  const answer = (await announcements.list({ pageNo: 1, pageSize: 100, sort: { startsOn: -1 } })) as ListAnswer;
  const refused = answer.errors && (Array.isArray(answer.errors) ? answer.errors.length > 0 : Boolean(answer.errors));
  if (refused) throw new Error("The announcements could not be loaded.");
  return answer.data?.getAnnouncements?.items ?? [];
}

export function useAnnouncements() {
  return useQuery({ queryFn: listAnnouncements, queryKey: ["announcements"], staleTime: 0 });
}

async function createAnnouncement(input: AnnouncementInput) {
  ensureSaved((await announcements.create(input)) as GatewayAnswer);
  return true;
}

async function updateAnnouncement(itemId: string, input: AnnouncementInput) {
  ensureSaved((await announcements.update(itemId, input)) as GatewayAnswer);
  return true;
}

async function removeAnnouncement(itemId: string) {
  ensureSaved((await announcements.delete(itemId)) as GatewayAnswer);
  return true;
}

export { createAnnouncement, updateAnnouncement, removeAnnouncement };
export type { BlocksApiError };

/** Dhaka's calendar day for a moment, as a sortable "2026-12-14" key. */
export function dhakaDayKey(value: Date | string): string {
  const when = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Dhaka" }).format(when);
}

/**
 * The announcements a visitor sees on Home: published, running on the Dhaka day `now`
 * falls on (both start and end days included), newest first, at most three.
 */
export function runningAnnouncements(all: Announcement[], now: Date): Announcement[] {
  const today = dhakaDayKey(now);
  return all
    .filter((item) => item.published && item.startsOn && item.endsOn)
    .filter((item) => dhakaDayKey(item.startsOn as string) <= today && today <= dhakaDayKey(item.endsOn as string))
    .sort((a, b) => {
      const startA = dhakaDayKey(a.startsOn as string);
      const startB = dhakaDayKey(b.startsOn as string);
      if (startA !== startB) return startB.localeCompare(startA);
      return (b.createdDate ?? "").localeCompare(a.createdDate ?? "");
    })
    .slice(0, 3);
}

/** "Until 18 May", the line the design puts beside an announcement's title. */
export function untilLine(endsOn: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "Asia/Dhaka" }).format(new Date(endsOn));
}

/**
 * What the Home strip has to show: the running announcements, or nothing while none run.
 * A refused or failed read is not "no announcements"; it is reported apart so the strip is left off.
 */
export type AnnouncementStrip =
  | { state: "ready"; items: Announcement[] }
  | { state: "failed" };

export function runningFromAnswer(answer: Announcement[] | undefined, failed: boolean, now: Date): AnnouncementStrip {
  if (failed || !answer) return { state: "failed" };
  try {
    return { state: "ready", items: runningAnnouncements(answer, now) };
  } catch {
    return { state: "failed" };
  }
}
