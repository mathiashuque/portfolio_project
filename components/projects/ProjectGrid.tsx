import ProjectTile from "./ProjectTile";
import type { Project } from "./types";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {projects.map((project) => (
        <ProjectTile key={project.name} project={project} />
      ))}
    </div>
  );
}
