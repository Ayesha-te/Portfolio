import { useState } from "react";
import { graphics } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { cardClass, hoverCardClass, img, Lightbox, Section } from "./shared";

export function Graphics() {
  const [enlarged, setEnlarged] = useState<{ src: string; alt: string } | null>(null);

  return (
    <Section id="graphics" title="Graphic design" intro="Select an image to see it larger.">
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {graphics.map((graphic) => {
          const alt = `${graphic.title}: ${graphic.description}`;
          return (
            <li key={graphic.id}>
              <button
                type="button"
                onClick={() => setEnlarged({ src: img(graphic.image), alt })}
                className={cn(cardClass, hoverCardClass, "block w-full overflow-hidden text-left")}
              >
                <img
                  src={img(`${graphic.image}-thumb`)}
                  alt={alt}
                  width={480}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square h-auto w-full object-cover"
                />
                <span className="block px-4 py-3 text-sm font-semibold">{graphic.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <Lightbox image={enlarged} onClose={() => setEnlarged(null)} />
    </Section>
  );
}
