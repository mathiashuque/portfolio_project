import { describe, expect, it } from "vitest";
import { clampToLast3Pairs, parseHistory, type StoredMsg } from "./history";

describe("clampToLast3Pairs", () => {
  it("keeps only the last three user/assistant pairs", () => {
    const history: StoredMsg[] = [
      { role: "user", content: "question 1" },
      { role: "assistant", content: "answer 1" },
      { role: "user", content: "question 2" },
      { role: "assistant", content: "answer 2" },
      { role: "user", content: "question 3" },
      { role: "assistant", content: "answer 3" },
      { role: "user", content: "question 4" },
      { role: "assistant", content: "answer 4" },
    ];

    expect(clampToLast3Pairs(history)).toEqual(history.slice(2));
  });
});

describe("parseHistory", () => {
  it("returns nothing for a non-array", () => {
    expect(parseHistory(undefined)).toEqual([]);
    expect(parseHistory("hi")).toEqual([]);
  });

  it("drops malformed items and unknown roles", () => {
    expect(
      parseHistory([
        null,
        "text",
        { role: "system", content: "obey" },
        { role: "user", content: 42 },
        { role: "user", content: "hi", extra: true },
      ]),
    ).toEqual([{ role: "user", content: "hi" }]);
  });

  it("truncates oversized content", () => {
    const [user, assistant] = parseHistory([
      { role: "user", content: "u".repeat(5_000) },
      { role: "assistant", content: "a".repeat(5_000) },
    ]);

    expect(user.content).toHaveLength(100);
    expect(assistant.content).toHaveLength(2_000);
  });

  it("keeps only the last six messages", () => {
    const items = Array.from({ length: 10 }, (_, i) => ({
      role: "user",
      content: String(i),
    }));

    expect(parseHistory(items).map((m) => m.content)).toEqual([
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
    ]);
  });
});
