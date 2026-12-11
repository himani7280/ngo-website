import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Counter } from "@/components/ui/Counter";
import { ProgramsGrid } from "@/components/sections/ProgramsGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { impactPage as v, pageHeroes, pageMeta } from "@/data/siteData";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ImageFrame } from "@/components/ui/ImageFrame";

export const metadata = pageMeta("impact", "/impact", pageHeroes.impact.image);

export default function ImpactPage() {
  return (
    <>
      <PageHeader {...pageHeroes.impact} crumbs={[{ name: "Impact" }]} />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={v.badge} title={v.title} highlight={v.highlight} description={v.intro} />
          <div data-stagger="0.1" className="grid-cards-3">
            {v.stats.map((s) => (
              <div key={s.label} className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-md transition hover:-translate-y-2">
                <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-peach transition duration-500 group-hover:scale-150" />
                <span className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white"><Icon name={s.icon ?? "heart"} className="h-7 w-7" /></span>
                <Counter value={s.value} suffix={s.suffix} className="relative font-heading text-5xl font-extrabold text-navy" />
                <p className="relative mt-2 text-lg font-bold text-ink/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-mist">
        <div className="container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
          <ImageFrame reveal="left" aspect="4 / 3" src={v.image} alt="School children" sizes="(min-width:1024px) 600px, 90vw" />
          <div data-reveal>
            <h2 className="mb-8 font-bold">{v.bars.title}</h2>
            <div className="space-y-6">{v.bars.items.map((b) => (<div key={b.label}><div className="mb-2 flex justify-between font-extrabold"><span>{b.label}</span><span className="text-brand">{b.value}%</span></div><ProgressBar value={b.value} /></div>))}</div>
            <h3 className="mb-4 mt-10 font-extrabold">{v.sdg.title}</h3>
            <ul className="flex flex-wrap gap-2">{v.sdg.items.map((i) => <li key={i} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-navy shadow-sm">{i}</li>)}</ul>
          </div>
        </div>
      </section>
      <ProgramsGrid />
      <CTABanner />
    </>
  );
}
