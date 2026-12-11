import Image from "next/image";
import { Check, BadgeCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stats } from "@/components/sections/Stats";
import { CTABanner } from "@/components/sections/CTABanner";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { aboutPage as a, pageHeroes, pageMeta } from "@/data/siteData";
import { FeatureCard } from "@/components/ui/Card";

export const metadata = pageMeta("about", "/about", pageHeroes.about.image);

export default function AboutPage() {
  const h = pageHeroes.about;
  return (
    <>
      <PageHeader {...h} crumbs={[{ name: "About Us" }]} />
      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" badge={a.badge} title={a.title} highlight={a.highlight} className="!mb-6" />
            {a.paragraphs.map((p) => <p key={p} data-reveal className="mb-5 text-lg leading-relaxed text-ink/75">{p}</p>)}
          </div>
          <div className="grid grid-cols-2 gap-5" data-stagger="0.15">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl"><Image src={a.images.main} alt="Children learning at a Hope Foundation centre" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" /></div>
            <div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={a.images.small} alt="Doctor with a patient at a health camp" fill sizes="300px" className="object-cover" /></div>
            <div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={a.images.third} alt="Women practising a textile craft" fill sizes="300px" className="object-cover" /></div>
          </div>
        </div>
      </section>
      <Stats />
      <section className="section-pad bg-mist">
        <div className="container-x">
          <SectionHeading badge={a.values.badge} title={a.values.title} highlight={a.values.highlight} />
          <div data-stagger="0.1" className="grid-cards-3">
            {a.values.items.map((v) => (
              <FeatureCard key={v.title} icon={v.icon} title={v.title} text={v.text} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-x">
          <div data-reveal="zoom" className="panel panel-navy panel-lg">
            <h2 className="mb-8 flex items-center gap-3 font-bold"><BadgeCheck className="h-9 w-9 text-gold" />{a.accreditation.title}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">{a.accreditation.items.map((i) => <li key={i} className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 font-bold"><Check className="h-5 w-5 text-gold" />{i}</li>)}</ul>
          </div>
        </div>
      </section>
      <PartnersStrip />
      <CTABanner />
    </>
  );
}
