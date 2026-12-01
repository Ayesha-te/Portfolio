import { ArrowDown, MessageCircle } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import {
  containerClass,
  externalProps,
  primaryButtonClass,
  secondaryButtonClass,
  whatsappUrl,
} from "./shared";

export function Hero() {
  return (
    <section id="top" className={cn(containerClass, "py-16 text-center sm:py-24")}>
      <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent" />
        {profile.availability}
      </p>
      <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
        I build websites, <span className="whitespace-nowrap">e-commerce</span> and business software
        for small businesses
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">
        Tell me what your business needs. I'll build it, put it online and help you after launch.
      </p>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <a href="#work" className={primaryButtonClass}>
          See my work
          <ArrowDown aria-hidden="true" className="h-5 w-5" />
        </a>
        <a href={whatsappUrl} {...externalProps} className={secondaryButtonClass}>
          WhatsApp me
          <MessageCircle aria-hidden="true" className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
