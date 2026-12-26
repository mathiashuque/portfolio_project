import React from "react";

type Segment = { text: string; href?: string };

// The odd-indexed parts of a split are the captured links: a Markdown link
// ([label](url), which the model sometimes writes), a bare URL or an email.
const LINK_RE =
  /(\[[^\]]+\]\((?:https?:\/\/|mailto:)[^\s)]+\)|(?:https?:\/\/|www\.)[^\s]*[^\s.,;:!?)\]]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
const MARKDOWN_LINK_RE = /^\[([^\]]+)\]\((.+)\)$/;

function toHref(url: string) {
  if (/^(https?|mailto):/.test(url)) return url;
  return url.startsWith("www.") ? `https://${url}` : `mailto:${url}`;
}

export function parseLinks(text: string): Segment[] {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return { text: part };

    const [, label = part, url = part] = MARKDOWN_LINK_RE.exec(part) ?? [];
    return { text: label, href: toHref(url) };
  });
}

/** `limit` counts visible characters, so the typewriter never shows syntax. */
export function renderSegments(segments: Segment[], limit = Infinity) {
  let left = limit;

  return segments.map(({ text, href }, i) => {
    const shown = text.slice(0, Math.max(0, left));
    left -= text.length;

    if (!href || !shown) return <span key={i}>{shown}</span>;
    return (
      <a
        key={i}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline text-accent-ink hover:no-underline wrap-anywhere"
      >
        {shown}
      </a>
    );
  });
}

export function renderWithLinks(text: string) {
  return renderSegments(parseLinks(text));
}
