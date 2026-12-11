import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BlogList } from "@/components/sections/BlogList";
import { NewsletterBand } from "@/components/sections/NewsletterBand";
import { blogVariant as v, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("blog", "/blog", pageHeroes.blog.image);

export default function BlogPage() {
  return (
    <>
      <PageHeader {...pageHeroes.blog} crumbs={[{ name: "Media" }, { name: "Blog" }]} />
      <section className="section-pad"><div className="container-x"><SectionHeading badge={v.page.badge} title={v.page.title} highlight={v.page.highlight} description={v.page.description} /><BlogList categories={v.categories} items={v.items} /></div></section>
      <NewsletterBand />
    </>
  );
}
