import { useEffect, useRef, type ReactNode, type SVGProps } from "react";
import { X } from "lucide-react";
import cvFileUrl from "@/assets/MyCV.pdf?url";
import { contactMethods, profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

// Only the optimized (and, where needed, blurred) copies in assets/web are published.
const images = Object.fromEntries(
  Object.entries(
    import.meta.glob("../../assets/web/*.webp", { eager: true, import: "default" }) as Record<
      string,
      string
    >,
  ).map(([path, url]) => [path.split("/").pop()!.replace(".webp", ""), url]),
);

export const img = (name: string) => images[name] ?? "";

export const cvUrl = cvFileUrl;

export const whatsappUrl = contactMethods.find((method) => method.label === "WhatsApp")!.href;

export const containerClass = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const cardClass = "rounded-2xl border border-border bg-card";

export const hoverCardClass =
  "transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors";

export const primaryButtonClass = cn(
  buttonBase,
  "bg-accent text-accent-foreground hover:bg-foreground",
);

export const secondaryButtonClass = cn(
  buttonBase,
  "border border-foreground/20 bg-card text-foreground hover:border-accent hover:text-accent",
);

export const externalProps = { target: "_blank", rel: "noreferrer" } as const;

export const phoneHref = contactMethods.find((method) => method.label === "Phone")!.href;

export const emailHref = `mailto:${profile.email}`;

export function Section({
  id,
  title,
  intro,
  tinted,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-16 py-16 sm:py-24", tinted && "bg-surface")}
    >
      <div className={containerClass}>
        <h2 id={`${id}-title`} className="text-3xl font-semibold sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** Click-to-enlarge viewer. The native dialog handles focus and the Escape key. */
export function Lightbox({
  image,
  onClose,
}: {
  image: { src: string; alt: string } | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (image && !ref.current?.open) ref.current?.showModal();
  }, [image]);

  if (!image) return null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={() => ref.current?.close()}
      aria-label={image.alt}
      className="m-auto max-h-[100dvh] max-w-[100vw] bg-transparent p-3 backdrop:bg-black/85"
    >
      <button
        type="button"
        aria-label="Close image"
        className="fixed right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black"
      >
        <X className="h-5 w-5" />
      </button>
      <img
        src={image.src}
        alt={image.alt}
        className="max-h-[88dvh] w-auto max-w-full rounded-lg object-contain"
      />
    </dialog>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="20"
      height="20"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.13 0 .31.21.68.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="20"
      height="20"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
