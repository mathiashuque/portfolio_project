"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project } from "./types";

export default function ProjectTile({ project }: { project: Project }) {
  const t = useTranslations("Projects");

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      style={{ "--tile": project.color } as CSSProperties}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/10 bg-panel transition duration-300 hover:-translate-y-1.5 hover:border-(--tile) hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* The screenshot peeks out of its color, and rises on hover. */}
      <div className="overflow-hidden bg-(--tile) px-6 pt-6 sm:px-8 sm:pt-8">
        <div className="relative aspect-video translate-y-3 overflow-hidden rounded-t-lg shadow-2xl transition-transform duration-500 ease-out group-hover:translate-y-0">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="flex items-center justify-between gap-3 text-2xl font-bold tracking-tight text-text">
          {project.name}
          <span className="sr-only">({t("view")})</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-6 w-6 shrink-0 text-muted/60 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </h3>

        <p className="mt-2 text-base leading-normal text-muted/85">
          {t(project.descriptionKey)}
        </p>

        <p className="mt-auto pt-4 text-sm font-medium text-muted/75">
          {project.tech.join(" · ")}
        </p>
      </div>
    </a>
  );
}
