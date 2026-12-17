import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/contact";
import { Gallery } from "@/components/site/gallery";
import { About, Audiences, EvaFresh, Hero, Progress, Services } from "@/components/site/sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { site } from "@/config/site";
import { getVisibleGalleryItems } from "@/config/site-helpers";
import { useIsPreview } from "@/hooks/use-is-preview";

// No og:image here: the hero is a bundled file, so hosting supplies the share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.seo.title },
      { name: "description", content: site.seo.description },
      { property: "og:title", content: site.seo.title },
      { property: "og:description", content: site.seo.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.legalName },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: site.seo.title },
      { name: "twitter:description", content: site.seo.description },
    ],
  }),
  component: Index,
});

function Index() {
  const isPreview = useIsPreview();
  const galleryItems = getVisibleGalleryItems(site.gallery.items, isPreview);
  // Never link to a section that is not on the page.
  const nav = site.nav.filter((item) => item.href !== "#gallery" || galleryItems.length > 0);

  return (
    <>
      <SiteHeader nav={nav} />
      <main id="main">
        <Hero />
        <About />
        <EvaFresh />
        <Services />
        <Progress />
        <Gallery items={galleryItems} />
        <Audiences />
        <Contact showPlaceholders={isPreview} />
      </main>
      <SiteFooter nav={nav} />
    </>
  );
}
