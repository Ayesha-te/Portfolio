import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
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
  Lightbox,
  secondaryButtonClass,
  Section,
} from "./shared";

const PAGE_SIZE = 9;

export function AllProjects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]["id"]>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [enlarged, setEnlarged] = useState<Enlarged | null>(null);
  const filtered =
    filter === "all"
      ? otherProjects
      : otherProjects.filter((project) => project.category === filter);

  // The "Websites" and "Apps" links in the navbar pre-select a filter.
  useEffect(() => {
    const filterForHash: Record<string, typeof filter> = { "#websites": "client", "#apps": "app" };
    const apply = () => {
      const next = filterForHash[window.location.hash];
      if (next) {
        setFilter(next);
        setVisible(PAGE_SIZE);
      }
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      const href = link?.getAttribute("href");
      if (href && href in filterForHash) setTimeout(apply, 0);
    };
    apply();
    window.addEventListener("hashchange", apply);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", apply);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <Section
      id="all-projects"
      title="All projects"
      intro={`${liveProjectCount} live projects online, including client sites, AI tools .`}
    >
      <span id="websites" className="block scroll-mt-24" />
      <span id="apps" className="block scroll-mt-24" />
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
          <ProjectCard key={project.id} project={project} onEnlarge={setEnlarged} />
        ))}
      </ul>
      <Lightbox image={enlarged} onClose={() => setEnlarged(null)} />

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

type Enlarged = { src: string; alt: string };

function ProjectCard({
  project,
  onEnlarge,
}: {
  project: Project;
  onEnlarge: (image: Enlarged) => void;
}) {
  const alt = `Preview of ${project.title}`;

  return (
    <li className={cn(cardClass, hoverCardClass, "flex flex-col overflow-hidden")}>
      {project.phoneScreen ? (
        <button
          type="button"
          aria-label={`Enlarge ${project.title} screenshot`}
          onClick={() => onEnlarge({ src: img(project.enlargeImage ?? project.image), alt })}
          className="block aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted pt-5"
        >
          <span className="mx-auto block w-[46%] max-w-[170px] overflow-hidden rounded-t-[1.6rem] border-[5px] border-b-0 border-foreground bg-foreground">
            <img
              src={img(project.image)}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="block w-full rounded-t-[1.2rem] object-top"
            />
          </span>
        </button>
      ) : (
        <img
          src={img(project.image)}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full border-b border-border bg-muted object-cover object-top"
        />
      )}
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
