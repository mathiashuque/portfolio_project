import { useTranslations } from "next-intl";

export function ChatSuggestions({
  suggestions,
  onPick,
  disabled,
}: {
  suggestions: string[];
  onPick: (s: string) => void;
  disabled?: boolean;
}) {
  const t = useTranslations("ChatWidget");

  return (
    <div className="pt-1">
      <p className="mb-2 text-sm text-muted/80">{t("suggestions.label")}</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onPick(s)}
            disabled={disabled}
            className="rounded-full border border-border/15 bg-panel px-3 py-1.5 text-sm text-text/85 transition hover:bg-border/10 hover:text-text focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-50"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
