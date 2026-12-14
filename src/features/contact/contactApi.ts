import { useQuery } from "@tanstack/react-query";
import { blocksClient } from "../../lib/blocks/client";

export type ContactMessage = {
  itemId?: string;
  name?: string;
  email?: string;
  message?: string;
  sentAt?: string;
  createdDate?: string;
};

export type ContactMessageInput = {
  name: string;
  email: string;
  message: string;
  sentAt: string;
};

const messages = blocksClient.data.collection<ContactMessage>("ContactMessage", {
  fields: ["name", "email", "message", "sentAt", "createdDate"]
});

type GatewayAnswer = {
  errors?: unknown;
  acknowledged?: boolean;
};

/** A gateway save can answer 200 and still refuse: throw with the reason so no screen reports it as sent. */
function ensureSaved(answer: GatewayAnswer): void {
  const refused = answer.errors && (Array.isArray(answer.errors) ? answer.errors.length > 0 : Boolean(answer.errors));
  if (refused) {
    const first = Array.isArray(answer.errors) ? answer.errors[0] : answer.errors;
    const message = typeof first === "string" ? first : (first as { message?: string })?.message;
    throw new Error(message || "The message could not be sent.");
  }
  if (answer.acknowledged === false) throw new Error("The message could not be sent.");
}

type ListAnswer = {
  data?: { getContactMessages?: { items?: ContactMessage[] } };
  errors?: unknown;
};

/** A visitor sends one message; there is no read back to them. */
export async function sendContactMessage(input: ContactMessageInput): Promise<void> {
  ensureSaved((await messages.create(input)) as GatewayAnswer);
}

/** The team's list of messages, newest first. Editors only. */
async function listMessages(): Promise<ContactMessage[]> {
  const answer = (await messages.list({ pageNo: 1, pageSize: 100, sort: { sentAt: -1 } })) as ListAnswer;
  const refused = answer.errors && (Array.isArray(answer.errors) ? answer.errors.length > 0 : Boolean(answer.errors));
  if (refused) throw new Error("The messages could not be loaded.");
  return answer.data?.getContactMessages?.items ?? [];
}

export function useContactMessages() {
  return useQuery({ queryFn: listMessages, queryKey: ["contact-messages"], staleTime: 0 });
}

export async function removeContactMessage(itemId: string): Promise<void> {
  ensureSaved((await messages.delete(itemId)) as GatewayAnswer);
}

/** The words a message form is checked against, shared by the page and its checks. */
export const MESSAGE_LIMITS = { email: 120, message: 1000, name: 80 } as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Whether the three fields satisfy the form's rules: name and message filled, a real-looking email, all within length. */
export function isMessageValid(values: { name: string; email: string; message: string }): boolean {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  return (
    name.length > 0 && name.length <= MESSAGE_LIMITS.name &&
    email.length > 0 && email.length <= MESSAGE_LIMITS.email && EMAIL_PATTERN.test(email) &&
    message.length > 0 && message.length <= MESSAGE_LIMITS.message
  );
}

/** "14 December 2026, 4:05 pm", the moment a message arrived, in Dhaka time. */
export function sentAtDhaka(value: string | undefined): string {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka"
  }).format(new Date(value));
}
