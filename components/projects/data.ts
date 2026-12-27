import type { FeaturedProject, Project } from "./types";

export const FEATURED_PROJECT: FeaturedProject = {
  name: "SILO",
  descriptionKey: "silo",
  descriptionSecondaryKey: "siloDescriptionSecondary",
  tech: [
    "TypeScript",
    "Next.js",
    "NestJS",
    "PostgreSQL",
    "RabbitMQ",
    "Elasticsearch",
    "Docker",
  ],
  secondaryTitleKey: "siloSecondaryTitle",
  statusKey: "siloStatus",
  altKey: "siloImageAlt",
  image: "/projects/silo.webp",
  partnershipKey: "siloPartnership",
  partnerLogo: "/projects/sonda-logo.svg",
  partnerName: "SONDA Uruguay",
  partnerUrl: "https://www.sonda.com/",
  highlightsKey: "siloHighlights",
};

export const PROJECTS: Project[] = [
  {
    name: "Hireflow",
    color: "#0f766e",
    descriptionKey: "hireflow",
    tech: [".NET", "Next.js", "PostgreSQL", "Docker"],
    link: "https://hireflow.mathiashuque.dev/",
    image: "/projects/hireflow.webp",
  },
  {
    name: "Algorithms Playground",
    color: "#4f46e5",
    descriptionKey: "algorithmsPlayground",
    tech: ["Next.js", "Tailwind", "TypeScript"],
    link: "https://algorithms-playground.mathiashuque.dev/",
    image: "/projects/algorithms-playground.webp",
  },
  {
    name: "MyPDF",
    color: "#be123c",
    descriptionKey: "myPdf",
    tech: ["Next.js", "Tailwind", "TypeScript"],
    link: "https://my-pdf.mathiashuque.dev/en",
    image: "/projects/mypdf.webp",
  },
  {
    name: "FavForge",
    color: "#a21caf",
    descriptionKey: "favForge",
    tech: ["Next.js", "Tailwind", "TypeScript"],
    link: "https://favforge.mathiashuque.dev/",
    image: "/projects/favforge.webp",
  },
  {
    name: "DocuLens",
    color: "#6d28d9",
    descriptionKey: "docuLens",
    tech: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL"],
    link: "https://doculens.mathiashuque.dev/es",
    image: "/projects/doculens.webp",
  },
];
