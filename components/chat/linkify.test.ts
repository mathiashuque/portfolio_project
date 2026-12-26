import { describe, expect, it } from "vitest";
import { parseLinks, renderSegments, renderWithLinks } from "./linkify";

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

  it("links mailto Markdown links and bare email addresses", () => {
    expect(
      links("[a@example.com](mailto:a@example.com) or b@example.com."),
    ).toEqual([
      ["a@example.com", "mailto:a@example.com"],
      ["b@example.com", "mailto:b@example.com"],
    ]);
  });

  it("limits by visible characters, not by link syntax", () => {
    const nodes = renderSegments(
      parseLinks("On [LinkedIn](https://example.com/in/me) now"),
      7,
    );
    expect(
      nodes.map((node) => (node.props as { children: string }).children),
    ).toEqual(["On ", "Link", ""]);
  });
});
