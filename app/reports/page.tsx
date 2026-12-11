import { Check, FileText, Download } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { reportsPage as v, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("reports", "/reports", pageHeroes.reports.image);

export default function ReportsPage() {
  return (
    <>
      <PageHeader {...pageHeroes.reports} crumbs={[{ name: "Impact", path: "/impact" }, { name: "Reports" }]} />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={v.badge} title={v.title} highlight={v.highlight} description={v.intro} />
          <ul data-stagger="0.08" className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">{v.reports.map((r) => (
            <li key={r.year + r.title}><a href="/contact" className="panel panel-white group flex items-center gap-5 transition hover:-translate-y-1 hover:shadow-lg"><span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-peach text-brand transition group-hover:bg-brand group-hover:text-white"><FileText className="h-7 w-7" /></span><span className="flex-1"><span className="block text-xs font-extrabold uppercase tracking-wider text-brand">{r.year}</span><span className="block font-bold">{r.title}</span><span className="text-sm text-ink/55">{r.type} &middot; {r.size}</span></span><Download className="h-5 w-5 text-navy/60" /></a></li>))}</ul>
        </div>
      </section>
      <section className="section-pad bg-mist">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-2">
          <div data-reveal="left" className="panel panel-white"><h2 className="mb-7 font-bold">{v.funds.title}</h2><div className="space-y-5">{v.funds.items.map((b) => <div key={b.label}><div className="mb-1.5 flex justify-between font-extrabold"><span>{b.label}</span><span className="text-brand">{b.value}%</span></div><ProgressBar value={b.value} /></div>)}</div></div>
          <div data-reveal="right" className="panel panel-navy"><h2 className="mb-7 font-bold">Governance</h2><ul className="space-y-4">{v.governance.map((g) => <li key={g} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-gold" />{g}</li>)}</ul></div>
        </div>
      </section>
    </>
  );
}
