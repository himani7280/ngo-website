import { blogVariant } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { BlogCard } from "./BlogCard";

export const BlogPreview = () => (
  <section className="section-pad bg-mist">
    <div className="container-x">
      <SectionHeading badge="Latest Stories" title="News & updates from" highlight="the field" description="Short reads from our teams, volunteers and the communities we serve." />
      <div data-stagger="0.12" className="grid-cards-3">{blogVariant.items.slice(0, 3).map((p) => <BlogCard key={p.slug} post={p} />)}</div>
      <div data-reveal className="mt-12 text-center"><Button href="/blog" variant="ghost">Read all stories</Button></div>
    </div>
  </section>
);
