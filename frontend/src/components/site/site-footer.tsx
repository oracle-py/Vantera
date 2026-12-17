import { site } from "@/config/site";

import { Container } from "./layout";
import { Wordmark, type NavItem } from "./site-header";

export function SiteFooter({ nav }: { nav: NavItem[] }) {
  return (
    <footer className="on-dark bg-primary text-primary-foreground">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-sm">
            <Wordmark onDark />
            <p className="mt-4 font-semibold">{site.legalName}</p>
            <p className="mt-1 text-primary-foreground/80">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-sm text-sm font-medium text-primary-foreground/85 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-primary-foreground/20 pt-6 text-sm text-primary-foreground/75 sm:flex-row sm:justify-between">
          <p>{site.footer.brandNote}</p>
          <p>
            © {new Date().getFullYear()} {site.legalName}
          </p>
        </div>
      </Container>
    </footer>
  );
}
