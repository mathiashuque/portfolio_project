import { describe, expect, it } from "vitest";
import { renderWithLinks } from "./linkify";

const links = (text: string) =>
  renderWithLinks(text)
    .filter((node) => node.type === "a")
    .map((node) => {
      const props = node.props as { href: string; children: string };
      return [props.children, props.href];
    });

describe("renderWithLinks", () => {
  it("shows a Markdown link as its label", () => {
    expect(links("See [View Hireflow](https://example.com/).")).toEqual([
      ["View Hireflow", "https://example.com/"],
    ]);
  });

  it("keeps trailing punctuation out of a bare URL", () => {
    expect(links("(www.example.com), or https://example.com/a.")).toEqual([
      ["www.example.com", "https://www.example.com"],
      ["https://example.com/a", "https://example.com/a"],
    ]);
  });
});
