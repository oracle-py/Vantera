import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { isSupplied } from "@/config/site-helpers";

import { Container } from "./layout";

export type NavItem = { label: string; href: string };

export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      {isSupplied(site.logo.src) && (
        <img src={site.logo.src} alt="" aria-hidden="true" className="h-9 w-9" />
      )}
      <span
        className={`font-display text-2xl font-bold tracking-tight ${onDark ? "text-primary-foreground" : "text-primary"}`}
      >
        Vantera <span className="font-medium">AgriTech</span>
      </span>
    </span>
  );
}

export function SiteHeader({ nav }: { nav: NavItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          aria-label={`${site.legalName} — back to top`}
          className="shrink-0 rounded-sm"
        >
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-sm text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <a href={site.primaryCta.href}>{site.primaryCta.label}</a>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-primary hover:bg-secondary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <Container className="py-4">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-sm py-3 text-base font-medium text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild size="xl" className="mt-3 w-full">
            <a href={site.primaryCta.href} onClick={() => setOpen(false)}>
              {site.primaryCta.label}
            </a>
          </Button>
        </Container>
      </nav>
    </header>
  );
}
