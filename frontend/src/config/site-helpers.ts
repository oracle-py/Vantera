import type { ContactDetails, GalleryItem } from "./site";

export type ContactKind = "email" | "phone" | "whatsapp";
export type ContactMethod = { kind: ContactKind; value: string; href: string };

/** A detail counts as supplied when it is not blank and not a "[BUSINESS EMAIL]"-style placeholder. */
export function isSupplied(value: string | undefined): value is string {
  if (!value) return false;
  const v = value.trim();
  return v.length > 0 && !/[[\]]/.test(v);
}

const digits = (value: string) => value.replace(/\D/g, "");

/** Contact methods that have real details. Anything unfilled is left out. */
export function getContactMethods(
  contact: ContactDetails,
  options: { emailSubject?: string; whatsappMessage?: string } = {},
): ContactMethod[] {
  const methods: ContactMethod[] = [];
  if (isSupplied(contact.email) && contact.email.includes("@")) {
    const email = contact.email.trim();
    const subject = options.emailSubject
      ? `?subject=${encodeURIComponent(options.emailSubject)}`
      : "";
    methods.push({ kind: "email", value: email, href: `mailto:${email}${subject}` });
  }
  if (isSupplied(contact.phone) && digits(contact.phone).length >= 7) {
    const plus = contact.phone.trim().startsWith("+") ? "+" : "";
    methods.push({
      kind: "phone",
      value: contact.phone.trim(),
      href: `tel:${plus}${digits(contact.phone)}`,
    });
  }
  if (isSupplied(contact.whatsapp) && digits(contact.whatsapp).length >= 7) {
    const whatsappNumber = digits(contact.whatsapp).replace(/^0/, "234");
    const text = options.whatsappMessage
      ? `?text=${encodeURIComponent(options.whatsappMessage)}`
      : "";
    methods.push({
      kind: "whatsapp",
      value: contact.whatsapp.trim(),
      href: `https://wa.me/${whatsappNumber}${text}`,
    });
  }
  return methods;
}

/** Gallery items to render: filled ones always, unfilled ones only when placeholders are allowed. */
export function getVisibleGalleryItems(items: GalleryItem[], showPlaceholders: boolean) {
  return items.filter((item) => isSupplied(item.src) || showPlaceholders);
}

/** True on the editor preview and local development, false on the published site. */
export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return true;
  if (/\.lovableproject(-dev)?\.com$/.test(host)) return true;
  const suffix = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"].find((s) => host.endsWith(s));
  if (!suffix) return false;
  const labels = host.slice(0, -suffix.length).split(".");
  const first = labels[0] ?? "";
  if (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(first)) return true;
  if (/^project--.+-dev$/.test(first) && labels.length === 1) return true;
  return /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/.test(first) && labels.length === 2;
}
