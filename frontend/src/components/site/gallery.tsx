import { ImageIcon, Video } from "lucide-react";

import { site, type GalleryItem } from "@/config/site";
import { isSupplied } from "@/config/site-helpers";

import { Container, SectionHeading } from "./layout";
import { Reveal } from "./reveal";

function Media({ item }: { item: GalleryItem }) {
  if (!isSupplied(item.src)) {
    const PlaceholderIcon = item.type === "video" ? Video : ImageIcon;
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-primary/35 bg-surface p-6 text-center text-primary">
        <PlaceholderIcon aria-hidden="true" className="size-8" />
        <p className="text-sm font-semibold">
          {item.type === "video" ? "Video placeholder" : "Image placeholder"}
        </p>
        <p className="text-xs text-muted-foreground">
          Preview only — hidden on the published site until real media is added.
        </p>
      </div>
    );
  }
  if (item.type === "video") {
    return (
      <video
        controls
        controlsList="nodownload"
        onContextMenu={(event) => event.preventDefault()}
        muted
        preload="metadata"
        playsInline
        aria-label={item.alt}
        {...(item.poster ? { poster: item.poster } : {})}
        className="aspect-[4/3] w-full rounded-lg bg-brand-deep object-cover"
      >
        <source src={item.src} type="video/mp4" />
      </video>
    );
  }
  return (
    <img
      src={item.src}
      alt={item.alt}
      loading="lazy"
      decoding="async"
      className="aspect-[4/3] w-full rounded-lg object-cover"
    />
  );
}

/** Renders nothing when there are no items to show, so the published page never shows an empty gallery. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  if (items.length === 0) return null;
  const { gallery } = site;
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-background py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="gallery-heading"
            eyebrow={gallery.eyebrow}
            heading={gallery.heading}
          />
        </Reveal>
        <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <li key={item.id}>
              <Reveal delay={(index % 3) * 80}>
                <figure>
                  <Media item={item} />
                  <figcaption className="mt-4">
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
