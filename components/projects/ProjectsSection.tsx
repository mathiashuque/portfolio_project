"use client";

import { useTranslations } from "next-intl";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ProjectGrid from "./ProjectGrid";
import FeaturedProject from "./FeaturedProject";
import { FEATURED_PROJECT, PROJECTS } from "./data";

export default function ProjectsSection() {
  const t = useTranslations("Projects.header");

  return (
    <section
      id="projects"
      className="min-h-dvh px-6 max-w-7xl 2xl:max-w-360 mx-auto scroll-mt-28 mb-24"
    >
      {/* Header */}
      <Reveal duration={0.9} offset={50}>
        <SectionHeader title={t("title")} subtitle={t("subtitle")} />
      </Reveal>

      {/* Featured project */}
      <Reveal delay={0.12}>
        <FeaturedProject project={FEATURED_PROJECT} />
      </Reveal>

      {/* Grid */}
      <Reveal delay={0.18}>
        <ProjectGrid projects={PROJECTS} />
      </Reveal>
    </section>
  );
}
