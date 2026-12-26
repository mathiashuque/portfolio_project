import { useMemo, useRef } from "react";
import { useInView } from "motion/react";
import DragBadge from "./DragBadge";
import TypingParagraph from "./TypingParagraph";
import { useLocale, useTranslations } from "next-intl";

type HeroProps = {
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  dragKey: number;
};

export default function Hero({ constraintsRef, dragKey }: HeroProps) {
  const leftRef = useRef<HTMLDivElement | null>(null);
  const leftInView = useInView(leftRef, { amount: 0.35, once: true });

  const t = useTranslations("Home");

  const locale = useLocale();

  const cvHref = `/Mathias_Huque_CV_${locale}.pdf`;

  const fullText = useMemo(() => t("paragraph"), [t]);
  const [headlineBefore, headlineAfter] = useMemo(() => {
    const template = (t.raw("headline") as string).replace("{br}", " ");
    const [before = "", after = ""] = template.split("{highlight}");
    return [before, after];
  }, [t]);

  return (
    <div className="flex-1 flex items-center justify-center max-w-9xl">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div
          ref={constraintsRef}
          className="relative w-full flex flex-col items-center text-center"
        >
          <div
            ref={leftRef}
            className="w-full flex flex-col items-center text-center gap-3"
          >
            <DragBadge dragKey={dragKey} constraintsRef={constraintsRef} />

            <h1 className="max-w-5xl text-[clamp(2.5rem,13vw,3rem)] sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-bold leading-[1.02] text-balance tracking-tight animate-fade-up">
              {headlineBefore}
              <span className="bg-linear-to-r from-[rgb(var(--grad-from))] to-[rgb(var(--grad-to))] bg-clip-text text-transparent">
                {t("headlineHighlight")}
              </span>
              {headlineAfter}
            </h1>

            <div className="max-w-4xl">
              <TypingParagraph text={fullText} start={leftInView} />
            </div>

            <p className="mt-4 inline-flex items-center justify-center rounded-full border border-border/25 bg-panel px-4 py-2 text-sm sm:text-base text-muted/90">
              {t("availability")}
            </p>

            <div className="mt-4 flex flex-col sm:flex-row justify-center items-center gap-5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-accent text-slate-950 text-lg font-semibold hover:bg-accent-2 transition min-w-50"
              >
                {t("contactCta")}
              </a>

              <a
                href={cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-panel border border-border/15 text-lg font-semibold hover:border-border/40 transition min-w-50"
              >
                {t("cvCta")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
