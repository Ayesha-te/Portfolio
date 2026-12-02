import { useState } from "react";
import { marketing } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { cardClass, hoverCardClass, img, Lightbox, Section } from "./shared";

export function Marketing() {
  const [enlarged, setEnlarged] = useState<{ src: string; alt: string } | null>(null);

  return (
    <Section id="marketing" title={marketing.title} intro={marketing.intro}>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {marketing.stats.map((stat) => (
          <li key={stat.label} className={cn(cardClass, "p-5")}>
            <p className="font-display text-3xl font-semibold text-accent sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-snug text-muted-foreground">{stat.label}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-8 grid gap-5 lg:grid-cols-2">
        {marketing.shots.map((shot, index) => (
          <li key={shot.image} className={cn(index === 0 && "lg:col-span-2")}>
            <figure className={cn(cardClass, hoverCardClass, "h-full overflow-hidden")}>
              <button
                type="button"
                aria-label={`Enlarge: ${shot.caption}`}
                onClick={() => setEnlarged({ src: img(shot.image), alt: shot.alt })}
                className="block w-full bg-muted p-3 sm:p-4"
              >
                <img
                  src={img(shot.image)}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-auto w-full rounded-lg border border-border bg-white"
                />
              </button>
              <figcaption className="p-5 text-sm leading-relaxed text-muted-foreground">
                {shot.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <p className="mt-6 max-w-3xl text-sm text-muted-foreground">{marketing.note}</p>
      <Lightbox image={enlarged} onClose={() => setEnlarged(null)} />
    </Section>
  );
}
