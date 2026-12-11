import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { galleryVariant as g, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("gallery", "/gallery", pageHeroes.gallery.image);

export default function GalleryPage() {
  return (
    <>
      <PageHeader {...pageHeroes.gallery} crumbs={[{ name: "Media" }, { name: "Gallery" }]} />
      <section className="section-pad"><div className="container-x"><GalleryGrid categories={g.categories} items={g.items} /></div></section>
      <CTABanner />
    </>
  );
}
