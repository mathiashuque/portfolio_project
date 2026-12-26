import ProjectTile from "./ProjectTile";
import type { Project } from "./types";

/** Rows of two, three and two, so seven projects leave no tile on its own. */
const isInMiddleRow = (index: number) => index >= 2 && index <= 4;

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
      {projects.map((project, index) => (
        <div
          key={project.name}
          className={isInMiddleRow(index) ? "md:col-span-2" : "md:col-span-3"}
        >
          <ProjectTile project={project} />
        </div>
      ))}
    </div>
  );
}
