import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { containerClass, primaryButtonClass } from "./shared";

export const navLinks = [
  ["Work", "#work"],
  ["Websites", "#websites"],
  ["Apps", "#apps"],
  ["Services", "#services"],
  ["Marketing", "#marketing"],
  ["Skills", "#skills"],
  ["Process", "#process"],
  ["About", "#about"],
  ["Graphics", "#graphics"],
  ["Contact", "#contact"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className={cn(containerClass, "flex h-16 items-center gap-3")}>
        <a href="#top" className="mr-auto font-display text-xl font-semibold">
          Ayesha<span className="text-accent">.</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="font-medium text-muted-foreground hover:text-accent"
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className={cn(primaryButtonClass, "min-h-11 px-5 py-2 text-sm xl:ml-5")}>
          Hire me
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border xl:hidden">
          <ul className={cn(containerClass, "py-2")}>
            {navLinks.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg font-medium"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
