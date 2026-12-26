import { MAX_MESSAGE_CHARS } from "@/lib/chat";

export type StoredMsg = { role: "user" | "assistant"; content: string };

const MAX_ANSWER_CHARS = 2_000;

export function clampToLast3Pairs(msgs: StoredMsg[]) {
  // 3 pairs = 6 messages (user/assistant alternating)
  return msgs.slice(-6);
}

/**
 * El historial lo manda el navegador, así que no es confiable: se descarta lo
 * que no tenga la forma esperada y se recorta para acotar el costo en tokens.
 */
export function parseHistory(value: unknown): StoredMsg[] {
  if (!Array.isArray(value)) return [];

  const messages = value.flatMap((item: unknown): StoredMsg[] => {
    const { role, content } = (item ?? {}) as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return [];
    if (typeof content !== "string") return [];

    const max = role === "user" ? MAX_MESSAGE_CHARS : MAX_ANSWER_CHARS;
    return [{ role, content: content.slice(0, max) }];
  });

  return clampToLast3Pairs(messages);
}
