import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqPage as v, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("faq", "/faq", pageHeroes.faq.image);

export default function FaqPage() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: v.groups.flatMap((g) => g.items).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) };
  return (
    <>
      <PageHeader {...pageHeroes.faq} crumbs={[{ name: "FAQ" }]} />
      <section className="section-pad">
        <div className="container-x max-w-4xl">
          <SectionHeading badge={v.badge} title={v.title} highlight={v.highlight} />
          {v.groups.map((g) => <div key={g.title} className="mb-12" data-reveal><h2 className="mb-5 font-bold text-navy">{g.title}</h2><Accordion items={g.items} /></div>)}
          <div data-reveal="zoom" className="rounded-xl bg-peach p-10 text-center"><h2 className="font-bold">{v.cta.title}</h2><p className="mt-2 text-ink/70">{v.cta.text}</p><Button href={v.cta.link} className="mt-6">{v.cta.button}</Button></div>
        </div>
      </section>
      <JsonLd data={ld} />
    </>
  );
}
