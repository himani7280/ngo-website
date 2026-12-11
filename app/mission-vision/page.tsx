import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Counter } from "@/components/ui/Counter";
import { CTABanner } from "@/components/sections/CTABanner";
import { missionVision as m, pageHeroes, pageMeta } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { FeatureCard } from "@/components/ui/Card";

export const metadata = pageMeta("missionVision", "/mission-vision", pageHeroes.missionVision.image);

export default function MissionVisionPage() {
  return (
    <>
      <PageHeader {...pageHeroes.missionVision} crumbs={[{ name: "About", path: "/about" }, { name: "Mission & Vision" }]} />
      <section className="section-pad">
        <div className="container-x space-y-20">
          {m.cards.map((c, i) => (
            <div key={c.title} className="grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
              <div data-reveal={i % 2 ? "right" : "left"} className={i % 2 ? "lg:order-2" : ""}>
                <ImageFrame aspect="5 / 4" src={c.image} alt={c.title} sizes="(min-width:1024px) 600px, 90vw" />
              </div>
              <div data-reveal>
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-white"><Icon name={c.icon} className="h-8 w-8" /></span>
                <h2 className="mb-4 font-bold">{c.title}</h2>
                <p className="text-xl leading-relaxed text-ink/75">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section-pad bg-navy text-white">
        <div className="container-x">
          <SectionHeading light badge={m.goalsBadge} title={m.goalsTitle} highlight={m.goalsHighlight} />
          <div data-stagger="0.12" className="grid-cards-4">
            {m.goals.map((g) => (
              <div key={g.label} className="rounded-xl bg-white/10 p-8 text-center backdrop-blur"><Counter value={g.value} suffix={g.suffix} className="font-heading text-4xl font-extrabold text-gold" /><p className="mt-2 font-bold text-white/85">{g.label}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={m.pillars.badge} title={m.pillars.title} highlight={m.pillars.highlight} />
          <div data-stagger="0.12" className="grid-cards-3">
            {m.pillars.items.map((p, i) => (
              <FeatureCard key={p.title} className="relative" icon={p.icon} title={p.title} text={p.text}>
                <span className="absolute right-6 top-4 font-heading text-6xl font-extrabold text-brand/10">0{i + 1}</span>
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
