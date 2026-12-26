export const NAV_LINKS = [
  { href: "#home", key: "home" },
  { href: "#projects", key: "projects" },
  { href: "#experience", key: "experience" },
  { href: "#stack", key: "stack" },
  { href: "#contact", key: "contact" },
] as const;

export const linkBase =
  "relative whitespace-nowrap px-2 xl:px-3 py-2 rounded-lg text-base xl:text-lg font-medium transition-all duration-200 " +
  "hover:bg-border/10 hover:scale-[1.06] active:scale-[0.98]";

export const linkInactive = "text-muted hover:text-text";

export const linkActive = "text-accent-ink bg-accent/10 ring-1 ring-accent/35";

export const iconClass =
  "text-muted transition-all duration-200 " +
  "hover:text-slate-900 hover:scale-110 hover:drop-shadow-sm " +
  "active:scale-100 dark:hover:text-white";
