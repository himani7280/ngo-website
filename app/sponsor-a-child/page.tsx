import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";
import { sponsorPage as v, pageHeroes, formatUSD, pageMeta, cn } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";

export const metadata = pageMeta("sponsor", "/sponsor-a-child", pageHeroes.sponsor.image);

export default function SponsorPage() {
  return (
    <>
      <PageHeader {...pageHeroes.sponsor} crumbs={[{ name: "Get Involved" }, { name: "Sponsor a Child" }]} />
      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" badge={v.intro.badge} title={v.intro.title} highlight={v.intro.highlight} className="!mb-5" />
            <p data-reveal className="text-lg leading-relaxed text-ink/75">{v.intro.text}</p>
          </div>
          <ImageFrame reveal="right" aspect="4 / 3" src={v.intro.image} alt="Smiling children" sizes="(min-width:1024px) 600px, 90vw" />
        </div>
      </section>
      <section className="section-pad bg-mist">
        <div className="container-x">
          <SectionHeading badge="Plans" title="Choose how you" highlight="want to give" />
          <div data-stagger="0.12" className="grid items-stretch gap-7 lg:grid-cols-3">
            {v.plans.map((p) => (
              <div key={p.id} className={cn("relative flex flex-col rounded-2xl p-9 transition duration-300 hover:-translate-y-2", p.featured ? "bg-navy text-white shadow-lg lg:scale-105" : "bg-white shadow-lg")}>
                {p.featured && <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-brand px-5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white">Most popular</span>}
                <h3 className="font-bold">{p.name}</h3>
                <p className="mt-4 font-heading text-5xl font-extrabold">{formatUSD(p.amount)}<span className={cn("ml-1 text-base font-semibold", p.featured ? "text-white/70" : "text-ink/50")}>/ {p.period}</span></p>
                <ul className="my-8 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3"><Check className={cn("mt-1 h-5 w-5 shrink-0", p.featured ? "text-gold" : "text-leaf")} />{f}</li>)}</ul>
                <Button href="/donate" variant={p.featured ? "primary" : "navy"}>{v.cta}</Button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-x"><SectionHeading badge="How it works" title="Four simple" highlight="steps" />
          <div data-stagger="0.12" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{v.steps.map((s, i) => (
            <div key={s.title} className="text-center"><span className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-peach text-brand"><Icon name={s.icon} className="h-9 w-9" /><span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-extrabold text-white">{i + 1}</span></span><h3 className="font-bold">{s.title}</h3><p className="mt-2 text-ink/70">{s.text}</p></div>))}</div></div>
      </section>
      <CTABanner />
    </>
  );
}
