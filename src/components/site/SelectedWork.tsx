import { ExternalLink, Maximize2 } from "lucide-react";
import { useState } from "react";
import { featuredProjects, type Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import {
  cardClass,
  externalProps,
  hoverCardClass,
  img,
  Lightbox,
  primaryButtonClass,
  Section,
} from "./shared";

export function SelectedWork() {
  const [enlarged, setEnlarged] = useState<{ src: string; alt: string } | null>(null);

  return (
    <Section
      id="work"
      title="Selected work"
      intro="Six projects that show what I can build for you."
      tinted
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {featuredProjects.map((project) => (
          <WorkCard key={project.id} project={project} onEnlarge={setEnlarged} />
        ))}
      </div>
      <Lightbox image={enlarged} onClose={() => setEnlarged(null)} />
    </Section>
  );
}

function WorkCard({
  project,
  onEnlarge,
}: {
  project: Project;
  onEnlarge: (image: { src: string; alt: string }) => void;
}) {
  const src = img(project.image);
  const alt = `Screenshot of ${project.title}`;
  const screenshot = src ? (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn(
        "h-full w-full",
        project.enlargeImage ? "object-contain" : "object-cover object-left-top",
      )}
    />
  ) : (
    <span className="flex h-full items-center justify-center text-muted-foreground">
      Screenshot coming soon
    </span>
  );

  return (
    <article className={cn(cardClass, hoverCardClass, "flex flex-col overflow-hidden")}>
      <div className="relative aspect-[16/10] border-b border-border bg-muted">
        {project.enlargeImage ? (
          <button
            type="button"
            className="group block h-full w-full bg-black"
            aria-label={`Enlarge ${project.title} screenshots`}
            onClick={() => onEnlarge({ src: img(project.enlargeImage!), alt })}
          >
            {screenshot}
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-black">
              <Maximize2 aria-hidden="true" className="h-4 w-4" />
              Enlarge
            </span>
          </button>
        ) : (
          screenshot
        )}
        {project.mobileImage && (
          <img
            src={img(project.mobileImage)}
            alt={`${project.title} on a phone`}
            loading="lazy"
            decoding="async"
            className="absolute bottom-3 right-3 w-[21%] rounded-xl border-4 border-foreground shadow-xl"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-semibold">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
        {project.result && <p className="mt-3 font-semibold text-accent">{project.result}</p>}
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li key={technology} className="rounded-full bg-muted px-3 py-1 text-sm">
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          {project.liveUrl && !project.hideLink ? (
            <a
              href={project.liveUrl}
              {...externalProps}
              className={cn(primaryButtonClass, "w-full")}
              aria-label={`View live project: ${project.title}`}
            >
              View live project
              <ExternalLink aria-hidden="true" className="h-5 w-5" />
            </a>
          ) : (
            <p className="flex min-h-12 items-center justify-center rounded-full border border-dashed border-border px-4 text-center text-sm text-muted-foreground">
              {project.hideLink
                ? "Private software, shown in screenshots"
                : "Internal software, no public link"}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
