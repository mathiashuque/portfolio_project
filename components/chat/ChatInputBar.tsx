import { Send } from "lucide-react";
import React from "react";
import { useTranslations } from "next-intl";
import { MAX_MESSAGE_CHARS } from "@/lib/chat";

export function ChatInputBar({
  inputRef,
  value,
  onChange,
  onSubmit,
  canSend,
  disabled,
}: {
  inputRef: React.RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  canSend: boolean;
  disabled: boolean;
}) {
  const t = useTranslations("ChatWidget");

  return (
    <form
      onSubmit={onSubmit}
      className="border-t border-border/15 bg-bg/80 px-3 py-3 backdrop-blur"
    >
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_MESSAGE_CHARS))}
          placeholder={t("input.placeholder")}
          className="h-10 flex-1 rounded-xl border border-border/15 bg-panel px-3 text-base text-text placeholder:text-muted/70 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/25"
          maxLength={MAX_MESSAGE_CHARS}
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={!canSend || disabled}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/15 bg-border/10 text-text transition hover:bg-border/15 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label={t("aria.send")}
        >
          <Send className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-1 text-[13px] text-muted/80">
        {value.length}/{MAX_MESSAGE_CHARS}
      </p>

      <p className="mt-2 text-[13px] leading-snug text-muted/80">
        {t("input.tipPrefix")}{" "}
        <span className="rounded bg-border/10 px-1">Esc</span>{" "}
        {t("input.tipSuffix")}
      </p>
    </form>
  );
}
