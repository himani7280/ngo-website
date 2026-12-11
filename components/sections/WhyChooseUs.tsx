import Image from "next/image";
import { whyChooseUsVariant as v } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/Card";

export const WhyChooseUs = () => (
  <section className="section-pad">
    <div className="container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-[1.05fr_1fr]">
      <div>
        <SectionHeading align="left" badge={v.badge} title={v.title} highlight={v.highlight} description={v.description} className="!mb-8" />
        <div data-stagger="0.1" className="grid gap-5 sm:grid-cols-2">
          {v.items.map((it) => (
            <FeatureCard key={it.title} icon={it.icon} title={it.title} text={it.text} />
          ))}
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[540px]" data-reveal="right">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl  shadow-lg">
          <Image src={v.image} alt="Volunteers working together" fill sizes="(min-width:1024px) 540px, 90vw" className="scale-110 object-cover" data-parallax="0.1" />
        </div>
        <div className="absolute -bottom-8 -left-6 hidden aspect-[4/3] w-[55%] overflow-hidden rounded-xl border-8 border-cream shadow-lg sm:block">
          <Image src={v.imageSecondary} alt="Women at a community meeting" fill sizes="300px" className="object-cover" />
        </div>
        <div className="absolute -right-3 top-10 rounded-2xl bg-white px-5 py-4 shadow-lg"><p className="font-heading text-3xl font-extrabold text-brand">92%</p><p className="text-xs font-bold text-ink/60">goes to programs</p></div>
      </div>
    </div>
  </section>
);
