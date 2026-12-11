import { MapPin, Briefcase, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { careersPage as v, pageHeroes, pageMeta } from "@/data/siteData";
import { FeatureCard } from "@/components/ui/Card";

export const metadata = pageMeta("careers", "/careers", pageHeroes.careers.image);

export default function CareersPage() {
  return (
    <>
      <PageHeader {...pageHeroes.careers} crumbs={[{ name: "About", path: "/about" }, { name: "Careers" }]} />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={v.intro.badge} title={v.intro.title} highlight={v.intro.highlight} description={v.intro.text} />
          <div data-stagger="0.1" className="grid-cards-4">{v.perks.map((p) => (
            <FeatureCard key={p.title} center icon={p.icon} title={p.title} text={p.text} />))}</div>
        </div>
      </section>
      <section className="section-pad bg-mist">
        <div className="container-x max-w-4xl">
          <SectionHeading badge="Open Roles" title="Current" highlight="openings" />
          <ul data-stagger="0.1" className="space-y-4">{v.jobs.map((j) => (
            <li key={j.title} className="panel panel-white flex flex-col justify-between gap-4 transition hover:shadow-lg sm:flex-row sm:items-center">
              <div><h3 className="font-bold">{j.title}</h3><p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-ink/65"><span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand" />{j.location}</span><span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-brand" />{j.type}</span><span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" />{j.experience}</span></p></div>
              <Button href={`mailto:${v.apply.email}?subject=${encodeURIComponent(j.title)}`} variant="navy" external>Apply</Button>
            </li>))}</ul>
          <p data-reveal className="mt-10 text-center text-ink/70">{v.apply.text}</p>
        </div>
      </section>
    </>
  );
}
