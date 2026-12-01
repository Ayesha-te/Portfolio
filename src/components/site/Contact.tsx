import { Download, Mail, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contactMethods, FORMSPREE_ID, profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import {
  cardClass,
  cvUrl,
  externalProps,
  GitHubIcon,
  LinkedInIcon,
  primaryButtonClass,
  secondaryButtonClass,
  Section,
} from "./shared";

const icons = {
  Email: Mail,
  Phone,
  WhatsApp: MessageCircle,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
} as const;

const inputClass =
  "mt-1 w-full rounded-xl border border-foreground/25 bg-background px-4 py-3 text-base";

export function Contact() {
  return (
    <Section
      id="contact"
      title="Let's talk about your project"
      intro="I usually reply within a day."
      tinted
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <ContactForm />
        <div>
          <ul className="grid gap-3">
            {contactMethods.map((method) => {
              const Icon = icons[method.label];
              const external = method.href.startsWith("http");
              return (
                <li key={method.label}>
                  <a
                    href={method.href}
                    {...(external ? externalProps : {})}
                    className={cn(
                      cardClass,
                      "flex items-center gap-4 px-5 py-4 transition-colors hover:border-accent",
                    )}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                    <span className="min-w-0">
                      <span className="block font-semibold">{method.label}</span>
                      <span className="block break-words text-sm text-muted-foreground">
                        {method.value}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={cvUrl}
            download="Ayesha-Jahangir-CV.pdf"
            className={cn(secondaryButtonClass, "mt-4 w-full")}
          >
            Download CV
            <Download aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>
      </div>
    </Section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!FORMSPREE_ID) {
      const subject = `Project enquiry from ${data.get("name")}`;
      const body = `${data.get("message")}\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={cn(cardClass, "space-y-4 self-start p-6 sm:p-8")}>
      <label className="block font-semibold">
        Your name
        <input name="name" required autoComplete="name" className={inputClass} />
      </label>
      <label className="block font-semibold">
        Your email
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </label>
      <label className="block font-semibold">
        What do you need?
        <textarea name="message" required rows={5} className={inputClass} />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(primaryButtonClass, "w-full")}
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="text-sm text-muted-foreground">
        {status === "sent" && "Thanks, your message was sent."}
        {status === "mailto" &&
          `Your email app should open with the message ready to send. If it doesn't, email ${profile.email} or use WhatsApp.`}
        {status === "error" &&
          `Sorry, that didn't send. Please email ${profile.email} or use WhatsApp.`}
      </p>
    </form>
  );
}
