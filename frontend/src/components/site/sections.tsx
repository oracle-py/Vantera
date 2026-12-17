import {
  ArrowRight,
  Boxes,
  Check,
  ClipboardCheck,
  Cog,
  Factory,
  Gauge,
  Handshake,
  LifeBuoy,
  Snowflake,
  Sprout,
  Tractor,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

import { Container, Eyebrow, SectionHeading, StatusBadge } from "./layout";
import { Reveal } from "./reveal";

const icons: Record<string, LucideIcon> = {
  engineering: Cog,
  operations: Sprout,
  advisory: ClipboardCheck,
  coldStorage: Snowflake,
  monitoring: Gauge,
  custom: Wrench,
  installation: Boxes,
  maintenance: LifeBuoy,
  farmers: Users,
  traders: Handshake,
  farms: Tractor,
  processors: Factory,
};

function Icon({ name, className }: { name: string; className?: string }) {
  const Component = icons[name] ?? Truck;
  return <Component aria-hidden="true" className={className} />;
}

export function Hero() {
  const { hero } = site;
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="on-dark bg-primary text-primary-foreground"
    >
      <div className="pattern-rows">
        <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:py-28">
          <div>
            <Eyebrow onDark>{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-heading"
              className="mt-6 text-[2.6rem] leading-[1.05] font-bold sm:text-6xl lg:text-[4.25rem]"
            >
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
              {hero.text}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="mint" size="xl">
                <a href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="onDark" size="xl">
                <a href={site.primaryCta.href}>{site.primaryCta.label}</a>
              </Button>
            </div>
          </div>
          <div>
            <img
              src={hero.image.src}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-2xl lg:aspect-[5/6]"
            />
          </div>
        </Container>
      </div>
      <div className="border-t border-primary-foreground/15 bg-brand-deep">
        <Container>
          <ul className="grid gap-x-8 gap-y-3 py-5 text-sm font-medium text-primary-foreground/90 sm:grid-cols-3">
            {hero.focus.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}

export function About() {
  const { about } = site;
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:gap-20">
          <Reveal>
            <SectionHeading id="about-heading" eyebrow={about.eyebrow} heading={about.heading}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{about.text}</p>
            </SectionHeading>
          </Reveal>
          <Reveal delay={100}>
            <img
              src={about.image.src}
              alt={about.image.alt}
              width={about.image.width}
              height={about.image.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover object-top lg:aspect-[4/5]"
            />
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {about.areas.map((area, index) => {
            const planned = area.status === "planned";
            return (
              <li key={area.title} className="h-full">
                <Reveal delay={index * 80} className="h-full">
                  <article
                    className={`flex h-full flex-col rounded-lg border p-7 ${planned ? "border-dashed border-primary/40 bg-surface" : "border-border bg-card"}`}
                  >
                    <span className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <Icon name={area.icon} className="size-5" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold text-foreground">{area.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{area.text}</p>
                    <div className="mt-6">
                      <StatusBadge planned={planned}>{about.statusLabels[area.status]}</StatusBadge>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export function EvaFresh() {
  const { evafresh } = site;
  return (
    <section id="evafresh" aria-labelledby="evafresh-heading" className="bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-last lg:order-first">
            <img
              src={evafresh.image.src}
              alt={evafresh.image.alt}
              width={evafresh.image.width}
              height={evafresh.image.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
          </Reveal>
          <Reveal>
            <SectionHeading
              id="evafresh-heading"
              eyebrow={evafresh.eyebrow}
              heading={evafresh.heading}
            >
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{evafresh.text}</p>
            </SectionHeading>
            <div className="mt-8">
              <p className="text-sm font-semibold text-foreground">{evafresh.monitoringLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {evafresh.monitoring.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-primary/25 bg-background px-4 py-1.5 text-sm font-medium text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-2">
          {evafresh.offerings.map((offering, index) => {
            const planned = offering.status === "planned";
            return (
              <li key={offering.title} className="h-full">
                <Reveal delay={index * 80} className="h-full">
                  <article
                    className={`flex h-full flex-col rounded-lg p-8 ${planned ? "border border-dashed border-primary/40 bg-background" : "on-dark bg-primary text-primary-foreground"}`}
                  >
                    <div>
                      {planned ? (
                        <StatusBadge planned>{evafresh.statusLabels.planned}</StatusBadge>
                      ) : (
                        <StatusBadge planned={false}>{evafresh.statusLabels.current}</StatusBadge>
                      )}
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold">{offering.title}</h3>
                    <p
                      className={`mt-3 leading-relaxed ${planned ? "text-muted-foreground" : "text-primary-foreground/85"}`}
                    >
                      {offering.text}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export function Services() {
  const { services } = site;
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-background py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="services-heading"
            eyebrow={services.eyebrow}
            heading={services.heading}
          />
        </Reveal>
        <ol className="mt-12 grid gap-x-10 border-t border-border md:grid-cols-2">
          {services.items.map((service, index) => (
            <li key={service.title} className="border-b border-border">
              <Reveal delay={(index % 2) * 80}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-6">
                  <span className="font-display text-sm font-semibold text-primary/60 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="min-w-0 text-lg font-semibold text-foreground">{service.title}</h3>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-surface text-primary">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <div className="on-dark mt-14 flex flex-col items-start justify-between gap-6 rounded-lg bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:p-10">
            <p className="font-display text-2xl leading-tight font-semibold sm:text-3xl">
              {services.cta.heading}
            </p>
            <Button asChild variant="mint" size="xl" className="shrink-0">
              <a href={services.cta.href}>
                {services.cta.label}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Progress() {
  const { progress } = site;
  return (
    <section
      id="progress"
      aria-labelledby="progress-heading"
      className="on-dark bg-primary text-primary-foreground"
    >
      <div className="pattern-rows py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              id="progress-heading"
              eyebrow={progress.eyebrow}
              heading={progress.heading}
              onDark
            />
          </Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {progress.statements.map((statement, index) => (
              <li key={statement} className="h-full">
                <Reveal delay={index * 80} className="h-full">
                  <div className="flex h-full flex-col rounded-lg border border-primary-foreground/20 bg-brand-deep/60 p-7">
                    <span className="flex size-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Check aria-hidden="true" className="size-5" />
                    </span>
                    <p className="mt-6 text-lg leading-snug font-medium">{statement}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <aside
              aria-label={progress.experienceNote.label}
              className="mt-8 rounded-lg border-l-4 border-accent bg-brand-deep/60 p-7 sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                {progress.experienceNote.label}
              </p>
              <p className="mt-3 max-w-3xl text-lg leading-relaxed text-primary-foreground/90">
                {progress.experienceNote.text}
              </p>
            </aside>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}

export function Audiences() {
  const { audiences } = site;
  return (
    <section
      id="who-we-serve"
      aria-labelledby="audiences-heading"
      className="bg-surface py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="audiences-heading"
            eyebrow={audiences.eyebrow}
            heading={audiences.heading}
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.items.map((audience, index) => (
            <li key={audience.title} className="h-full">
              <Reveal delay={index * 60} className="h-full">
                <div className="flex h-full flex-col gap-8 rounded-lg border border-border bg-card p-7">
                  <Icon name={audience.icon} className="size-7 text-primary" />
                  <h3 className="text-lg leading-snug font-semibold text-foreground">
                    {audience.title}
                  </h3>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
