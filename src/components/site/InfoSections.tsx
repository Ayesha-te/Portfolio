import { Download, Megaphone, MonitorSmartphone, Sparkles, Workflow } from "lucide-react";
import {
  about,
  processSteps,
  profile,
  services,
  skillGroups,
  testimonials,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { cardClass, cvUrl, img, secondaryButtonClass, Section } from "./shared";

const serviceIcons = [MonitorSmartphone, Workflow, Sparkles, Megaphone];

export function Services() {
  return (
    <Section id="services" title="Services" tinted>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = serviceIcons[index % serviceIcons.length];
          return (
            <li key={service.title} className={cn(cardClass, "p-6")}>
              <Icon aria-hidden="true" className="h-7 w-7 text-accent" />
              <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{service.description}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" tinted>
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className={cn(cardClass, "p-6")}>
            <h3 className="text-xl font-semibold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="rounded-full bg-muted px-3 py-1.5 text-sm font-medium">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Process() {
  return (
    <Section id="process" title="How I work">
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.title} className={cn(cardClass, "p-6")}>
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-semibold text-accent-foreground"
            >
              {index + 1}
            </span>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" title="What clients say">
      <ul className="grid gap-5 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <li key={index} className={cn(cardClass, "p-6")}>
            <figure>
              <blockquote className="text-lg leading-relaxed">“{item.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                <strong className="text-foreground">{item.name}</strong>, {item.role}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" title="About me" tinted>
      <div className="grid items-center gap-8 md:grid-cols-[280px_1fr] md:gap-12">
        <img
          src={img("me")}
          alt={`Portrait of ${profile.name}`}
          width={640}
          height={805}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-full max-w-[280px] rounded-2xl"
        />
        <div>
          <div className="max-w-2xl space-y-3 text-lg leading-relaxed">
            {about.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <a
            href={cvUrl}
            download="Ayesha-Jahangir-CV.pdf"
            className={cn(secondaryButtonClass, "mt-7")}
          >
            Download CV
            <Download aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>
      </div>
    </Section>
  );
}
