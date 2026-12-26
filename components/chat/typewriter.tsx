"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { parseLinks, renderSegments } from "./linkify";

type TypewriterProps = {
  text: string;
  start?: boolean;
  charsPerSecond?: number;
  className?: string;
  onDone?: () => void;
};

export default function Typewriter({
  text,
  start = true,
  charsPerSecond = 35,
  className = "",
  onDone,
}: TypewriterProps) {
  // Typing advances over what is visible: link syntax and URLs behind a label
  // are not characters to type, and ** markers are dropped.
  const segments = useMemo(
    () => parseLinks(text.replace(/\*\*([^*\n]+)\*\*/g, "$1")),
    [text],
  );
  const plain = segments.map((segment) => segment.text).join("");

  const [shown, setShown] = useState(start ? 0 : plain.length);
  const iRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const reducedMotion = useReducedMotion();

  // ✅ keep the latest onDone without retriggering the typing effect
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const stepMs = useMemo(
    () => Math.max(10, Math.floor(1000 / charsPerSecond)),
    [charsPerSecond],
  );

  useEffect(() => {
    if (!start) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      doneRef.current = true;

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShown(plain.length);
      return;
    }

    if (reducedMotion) {
      setShown(plain.length);
      onDoneRef.current?.();
      return;
    }

    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    doneRef.current = false;
    iRef.current = 0;
    setShown(0);

    timerRef.current = window.setInterval(() => {
      iRef.current += 1;
      setShown(iRef.current);

      if (iRef.current >= plain.length) {
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        if (!doneRef.current) {
          doneRef.current = true;
          onDoneRef.current?.();
        }
      }
    }, stepMs);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [start, plain, stepMs, reducedMotion]); // ✅ removed onDone

  const isDone = shown >= plain.length;

  return (
    <div className={className}>
      {/* Screen readers get the whole reply at once, not letter by letter. */}
      {!isDone && <span className="sr-only">{plain}</span>}

      <span aria-hidden={!isDone} className="whitespace-pre-wrap wrap-anywhere">
        {renderSegments(segments, shown)}
        {start && !isDone && (
          <motion.span
            aria-hidden="true"
            className="inline-block w-0.5 h-[1.05em] bg-text/70 align-[-0.12em] ml-2 rounded-sm"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.55, 0.56, 1],
            }}
          />
        )}
      </span>
    </div>
  );
}
