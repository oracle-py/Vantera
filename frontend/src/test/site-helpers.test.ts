import { describe, expect, it } from "vitest";

import { getContactMethods, getVisibleGalleryItems, isPreviewHost } from "@/config/site-helpers";
import type { GalleryItem } from "@/config/site";

const item = (id: string, src: string): GalleryItem => ({
  id,
  title: id,
  description: "",
  type: "image",
  src,
  alt: id,
});

describe("contact methods", () => {
  it("hides every method until real details are supplied", () => {
    expect(getContactMethods({ email: "", phone: "", whatsapp: "", location: "Nigeria" })).toEqual(
      [],
    );
    expect(
      getContactMethods({
        email: "[BUSINESS EMAIL]",
        phone: "[BUSINESS PHONE]",
        whatsapp: "[WHATSAPP NUMBER]",
        location: "Nigeria",
      }),
    ).toEqual([]);
  });

  it("builds direct email, telephone and WhatsApp links from supplied details", () => {
    const methods = getContactMethods({
      email: "hello@example.com",
      phone: "+234 800 000 0000",
      whatsapp: "+234 800 000 0001",
      location: "Nigeria",
    });
    expect(methods.map((m) => m.href)).toEqual([
      "mailto:hello@example.com",
      "tel:+2348000000000",
      "https://wa.me/2348000000001",
    ]);
  });

  it("shows only the methods that are filled in", () => {
    const methods = getContactMethods({
      email: "hello@example.com",
      phone: "",
      whatsapp: "",
      location: "Nigeria",
    });
    expect(methods.map((m) => m.kind)).toEqual(["email"]);
  });
});

describe("gallery", () => {
  const items = [item("filled", "/media/prototype.jpg"), item("empty", "")];

  it("hides unfilled items on the published site", () => {
    expect(getVisibleGalleryItems(items, false).map((i) => i.id)).toEqual(["filled"]);
  });

  it("keeps unfilled items as placeholders in the preview", () => {
    expect(getVisibleGalleryItems(items, true).map((i) => i.id)).toEqual(["filled", "empty"]);
  });
});

describe("preview host", () => {
  it("treats preview addresses as preview and published addresses as public", () => {
    expect(isPreviewHost("id-preview--470ea6dc-3388-451f-aab0-1bb57b3aed95.lovable.app")).toBe(
      true,
    );
    expect(isPreviewHost("localhost")).toBe(true);
    expect(isPreviewHost("vantera.lovable.app")).toBe(false);
    expect(isPreviewHost("www.vantera.com")).toBe(false);
  });
});
