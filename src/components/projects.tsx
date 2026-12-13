import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article id={project.title.toLowerCase().replaceAll(" ", "-")}>
      <div className="row">
        <h3>
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            {project.title} <ArrowUpRight size={15} aria-hidden />
          </a>
        </h3>
        {project.github && (
          <div className="links">
            <a href={project.github}>{project.clientGithub ? "Server" : "GitHub"}</a>
            {project.clientGithub && <a href={project.clientGithub}>Client</a>}
          </div>
        )}
      </div>
      <p>{project.description}</p>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.slice(0, 2).map((project) => <ProjectEntry key={project.title} project={project} />)}
      <details>
        <summary>More projects <ChevronDown size={15} aria-hidden /></summary>
        {projects.slice(2).map((project) => <ProjectEntry key={project.title} project={project} />)}
      </details>
    </section>
  );
}
