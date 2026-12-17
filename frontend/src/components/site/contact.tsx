import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";

import { site } from "@/config/site";
import { getContactMethods, type ContactKind } from "@/config/site-helpers";

import { Container, SectionHeading } from "./layout";
import { Reveal } from "./reveal";

const kindIcons: Record<ContactKind, LucideIcon> = {
  email: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
};

const allKinds: ContactKind[] = ["email", "phone", "whatsapp"];

export function Contact({ showPlaceholders }: { showPlaceholders: boolean }) {
  const { contactSection, contact } = site;
  const methods = getContactMethods(contact, {
    emailSubject: contactSection.emailSubject,
    whatsappMessage: contactSection.whatsappMessage,
  });
  const missing = allKinds.filter((kind) => !methods.some((method) => method.kind === kind));

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark bg-brand-deep text-primary-foreground"
    >
      <div className="pattern-rows py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              id="contact-heading"
              eyebrow={contactSection.eyebrow}
              heading={contactSection.heading}
              onDark
            >
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/85">
                {contactSection.text}
              </p>
            </SectionHeading>
          </Reveal>

          <Reveal delay={100}>
            <ul className="flex flex-col gap-3">
              {methods.map((method) => {
                const MethodIcon = kindIcons[method.kind];
                const external = method.kind === "whatsapp";
                return (
                  <li key={method.kind}>
                    <a
                      href={method.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-lg bg-accent p-5 text-accent-foreground transition-colors hover:bg-accent/85"
                    >
                      <MethodIcon aria-hidden="true" className="size-6 shrink-0" />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold tracking-wider uppercase">
                          {contactSection.labels[method.kind]}
                        </span>
                        <span className="block truncate text-lg font-semibold">{method.value}</span>
                      </span>
                    </a>
                  </li>
                );
              })}

              {showPlaceholders &&
                missing.map((kind) => {
                  const MethodIcon = kindIcons[kind];
                  return (
                    <li
                      key={kind}
                      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-lg border-2 border-dashed border-primary-foreground/35 p-5"
                    >
                      <MethodIcon aria-hidden="true" className="size-6 shrink-0 text-accent" />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold tracking-wider text-accent uppercase">
                          {contactSection.labels[kind]} placeholder
                        </span>
                        <span className="block text-sm text-primary-foreground/80">
                          Preview only — hidden on the published site until the real detail is
                          added.
                        </span>
                      </span>
                    </li>
                  );
                })}

              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-lg border border-primary-foreground/20 p-5">
                <MapPin aria-hidden="true" className="size-6 shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-wider text-accent uppercase">
                    {contactSection.labels.location}
                  </span>
                  <span className="block text-lg font-semibold">{contact.location}</span>
                </span>
              </li>
            </ul>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
