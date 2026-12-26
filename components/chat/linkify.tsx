import React from "react";

// The odd-indexed parts of a split are the captured links: a Markdown link
// ([label](url), which the model often writes) or a bare URL.
const LINK_RE =
  /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|(?:https?:\/\/|www\.)[^\s]*[^\s.,;:!?)\]])/g;
const MARKDOWN_LINK_RE = /^\[([^\]]+)\]\((.+)\)$/;

export function renderWithLinks(text: string) {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return <span key={i}>{part}</span>;

    const [, label = part, url = part] = MARKDOWN_LINK_RE.exec(part) ?? [];
    const href = url.startsWith("http") ? url : `https://${url}`;
    return (
      <a
        key={i}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline text-accent-ink hover:no-underline break-all"
      >
        {label}
      </a>
    );
  });
}
