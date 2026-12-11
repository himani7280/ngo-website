import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { partnersPage as v, pageHeroes, pageMeta } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { FeatureCard } from "@/components/ui/Card";

export const metadata = pageMeta("partners", "/partners", pageHeroes.partners.image);

export default function PartnersPage() {
  return (
    <>
      <PageHeader {...pageHeroes.partners} crumbs={[{ name: "About", path: "/about" }, { name: "Partners" }]} />
      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" badge={v.intro.badge} title={v.intro.title} highlight={v.intro.highlight} className="!mb-5" />
            <p data-reveal className="text-lg leading-relaxed text-ink/75">{v.intro.text}</p>
          </div>
          <ImageFrame reveal="right" aspect="4 / 3" src={v.intro.image} alt="Corporate volunteers building together" sizes="(min-width:1024px) 600px, 90vw" />
        </div>
      </section>
      <section className="section-pad bg-mist"><div className="container-x"><SectionHeading badge="Ways to partner" title="Choose how we" highlight="collaborate" />
        <div data-stagger="0.1" className="grid-cards-4">{v.ways.map((w) => (
          <FeatureCard key={w.title} center icon={w.icon} title={w.title} text={w.text} />))}</div></div></section>
      <PartnersStrip />
      <section className="section-pad pt-0"><div className="container-x"><div data-reveal="zoom" className="panel panel-navy panel-lg text-center"><h2 className="font-bold">{v.cta.title}</h2><p className="mx-auto mt-3 max-w-xl text-white/80">{v.cta.text}</p><Button href={v.cta.link} className="mt-8">{v.cta.button}</Button></div></div></section>
    </>
  );
}
