import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  liveProjectCount,
  otherProjects,
  projectFilters,
  type Project,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import {
  cardClass,
  externalProps,
  hoverCardClass,
  img,
  secondaryButtonClass,
  Section,
} from "./shared";

const PAGE_SIZE = 9;

export function AllProjects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]["id"]>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const filtered =
    filter === "all"
      ? otherProjects
      : otherProjects.filter((project) => project.category === filter);

  return (
    <Section
      id="all-projects"
      title="All projects"
      intro={`${liveProjectCount} live projects online, including client sites, AI tools and sample builds.`}
    >
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {projectFilters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => {
              setFilter(id);
              setVisible(PAGE_SIZE);
            }}
            className={cn(
              "min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors",
              filter === id
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-card hover:border-accent",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, visible).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>

      <p aria-live="polite" className="sr-only">
        Showing {Math.min(visible, filtered.length)} of {filtered.length} projects
      </p>

      {visible < filtered.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisible(visible + PAGE_SIZE)}
            className={secondaryButtonClass}
          >
            Show more ({filtered.length - visible} left)
          </button>
        </div>
      )}
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className={cn(cardClass, hoverCardClass, "flex flex-col overflow-hidden")}>
      <img
        src={img(project.image)}
        alt={`Preview of ${project.title}`}
        loading="lazy"
        decoding="async"
        className="aspect-[16/9] w-full border-b border-border bg-muted object-cover object-top"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        {project.note && (
          <p className="mt-2 self-start rounded-full bg-muted px-3 py-1 text-xs font-semibold">
            {project.note}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        {project.liveUrl && !project.hideLink && (
          <a
            href={project.liveUrl}
            {...externalProps}
            aria-label={`Visit ${project.title}`}
            className="mt-auto inline-flex min-h-11 items-center gap-1 self-start pt-3 font-semibold text-accent hover:underline"
          >
            Visit
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        )}
      </div>
    </li>
  );
}
