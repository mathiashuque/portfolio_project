"use client";

import React, { useMemo } from "react";
import { useTranslations } from "next-intl";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ExperienceTimeline from "./ExperienceTimeline";
import type { Experience } from "./types";
import { mapExperienceMessages } from "./getExperiences";

export default function ExperienceSection() {
  const t = useTranslations("Experience");

  const experiences = useMemo<Experience[]>(() => {
    const items = t.raw("items");
    // runtime safety
    if (!Array.isArray(items)) return [];
    return mapExperienceMessages(items);
  }, [t]);

  return (
    <section
      id="experience"
      className="min-h-dvh px-6 max-w-7xl 2xl:max-w-360 mx-auto scroll-mt-28 mb-30"
      aria-label="Experience"
    >
      {/* Header */}
      <Reveal duration={0.9} offset={50}>
        <SectionHeader title={t("title")} subtitle={t("subtitle")} />
      </Reveal>

      {/* Timeline */}
      <Reveal delay={0.15}>
        <ExperienceTimeline experiences={experiences} />
      </Reveal>
    </section>
  );
}
