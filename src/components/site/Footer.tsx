import { Mail, MessageCircle } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { navLinks } from "./Navbar";
import {
  containerClass,
  emailHref,
  externalProps,
  GitHubIcon,
  LinkedInIcon,
  whatsappUrl,
} from "./shared";

const iconLink = "flex h-11 w-11 items-center justify-center rounded-full hover:text-accent";

export function Footer() {
  return (
    <footer className="border-t border-border pb-24 pt-10 sm:pb-10">
      <div className={cn(containerClass, "flex flex-col items-center gap-5 text-center")}>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6">
            {navLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="inline-block py-2 font-medium hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2">
          <a href={profile.github} {...externalProps} aria-label="GitHub" className={iconLink}>
            <GitHubIcon />
          </a>
          <a href={profile.linkedin} {...externalProps} aria-label="LinkedIn" className={iconLink}>
            <LinkedInIcon />
          </a>
          <a href={emailHref} aria-label="Email" className={iconLink}>
            <Mail aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl}
      {...externalProps}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#0f7a3a] px-4 font-semibold text-white shadow-lg"
    >
      <MessageCircle aria-hidden="true" className="h-6 w-6" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
