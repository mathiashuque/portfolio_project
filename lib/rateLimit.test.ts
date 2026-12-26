import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { rateLimit } from "./rateLimit";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("rateLimit", () => {
  it("allows requests up to the limit, then reports the time left", () => {
    expect(rateLimit("a", 2, 60)).toEqual({ allowed: true });
    expect(rateLimit("a", 2, 60)).toEqual({ allowed: true });

    vi.advanceTimersByTime(15_000);

    expect(rateLimit("a", 2, 60)).toEqual({ allowed: false, retryAfter: 45 });
  });

  it("starts over once the window expires", () => {
    rateLimit("b", 1, 60);
    expect(rateLimit("b", 1, 60).allowed).toBe(false);

    vi.advanceTimersByTime(60_000);

    expect(rateLimit("b", 1, 60)).toEqual({ allowed: true });
  });

  it("counts each key on its own", () => {
    rateLimit("c", 1, 60);

    expect(rateLimit("d", 1, 60)).toEqual({ allowed: true });
  });
});
