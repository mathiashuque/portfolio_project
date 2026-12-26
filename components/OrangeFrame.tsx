import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const HANDLES = [
  "-left-1.5 -top-1.5",
  "-right-1.5 -top-1.5",
  "-left-1.5 -bottom-1.5",
  "-right-1.5 -bottom-1.5",
];

/** Box with four orange handles, like a selected layer in a design tool. */
export default function OrangeFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-block rounded-md border border-border whitespace-nowrap",
        className,
      )}
    >
      {children}
      {HANDLES.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={cn(
            "absolute h-3 w-3 rounded-xs border border-border bg-accent",
            position,
          )}
        />
      ))}
    </span>
  );
}
