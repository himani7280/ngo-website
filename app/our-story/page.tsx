import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { ourStory as s, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("ourStory", "/our-story", pageHeroes.ourStory.image);

export default function OurStoryPage() {
  return (
    <>
      <PageHeader {...pageHeroes.ourStory} crumbs={[{ name: "About", path: "/about" }, { name: "Our Story" }]} />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={s.badge} title={s.title} highlight={s.highlight} description={s.intro} className="!mb-6" />
          <ol className="relative mx-auto max-w-5xl">
            <div className="absolute bottom-0 left-5 top-0 w-0.5 bg-ink/10 lg:left-1/2 lg:-translate-x-1/2"><div data-draw className="h-full w-full bg-gradient-to-b from-brand to-gold" /></div>
            {s.timeline.map((t, i) => (
              <li key={t.year} className="relative mb-10 grid gap-6 pl-14 last:mb-0 lg:mb-12 lg:grid-cols-2 lg:gap-16 lg:pl-0">
                <span className="absolute left-5 top-2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-cream bg-brand text-[11px] font-extrabold text-white shadow-lg lg:left-1/2 lg:top-8" aria-hidden="true">{i + 1}</span>
                <div data-reveal={i % 2 ? "right" : "left"} className={i % 2 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg"><Image src={t.image} alt={t.title} fill sizes="(min-width:1024px) 480px, 90vw" className="object-cover transition duration-700 hover:scale-105" /></div>
                </div>
                <div data-reveal={i % 2 ? "left" : "right"} className={`self-center ${i % 2 ? "lg:order-1 lg:text-right" : ""}`}>
                  <p className="font-heading text-5xl font-extrabold text-brand/90">{t.year}</p>
                  <h3 className="mt-2 font-bold">{t.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
