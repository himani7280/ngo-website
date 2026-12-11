import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { DonateWidget } from "@/components/sections/DonateWidget";
import { Testimonials } from "@/components/sections/Testimonials";
import { donatePage as d, pageHeroes, projectsVariant, pageMeta } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";

export const metadata = pageMeta("donate", "/donate", pageHeroes.donate.image);

export default async function DonatePage({ searchParams }: { searchParams: Promise<{ project?: string }> }) {
  const { project } = await searchParams;
  const p = projectsVariant.items.find((x) => String(x.id) === project);
  return (
    <>
      <PageHeader {...pageHeroes.donate} crumbs={[{ name: "Donate" }]} />
      <section className="section-pad">
        <div className="container-x grid items-start gap-10 lg:gap-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            {p && <div className="mb-6 rounded-2xl bg-peach p-5 font-bold text-navy">You are supporting: {p.title}</div>}
            <DonateWidget initialCause={p?.program} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">{d.trust.map((t) => <li key={t.text} className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold shadow-sm"><Icon name={t.icon} className="h-5 w-5 text-leaf" />{t.text}</li>)}</ul>
          </div>
          <div className="space-y-8 lg:sticky lg:top-28">
            <ImageFrame reveal="right" aspect="4 / 3" src={d.side.image} alt="Volunteers preparing food packets" sizes="(min-width:1024px) 520px, 90vw" />
            <div className="panel panel-white">
              <h2 className="mb-5 font-bold">{d.side.title}</h2>
              <div className="space-y-4">{d.side.items.map((b) => <div key={b.label}><div className="mb-1.5 flex justify-between text-sm font-extrabold"><span>{b.label}</span><span className="text-brand">{b.value}%</span></div><ProgressBar value={b.value} /></div>)}</div>
            </div>
            <div className="panel panel-navy">
              <h2 className="mb-4 font-bold">{d.bank.title}</h2>
              <ul className="space-y-1.5 text-white/85">{d.bank.lines.map((l) => <li key={l}>{l}</li>)}</ul>
              <p className="mt-4 text-xs text-gold">{d.bank.note}</p>
            </div>
          </div>
        </div>
      </section>
      <Testimonials />
    </>
  );
}
