import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeadForm } from "@/components/ui/LeadForm";
import { Stats } from "@/components/sections/Stats";
import { volunteerPage as v, pageHeroes, pageMeta } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { FeatureCard } from "@/components/ui/Card";

export const metadata = pageMeta("volunteer", "/volunteer", pageHeroes.volunteer.image);

export default function VolunteerPage() {
  return (
    <>
      <PageHeader {...pageHeroes.volunteer} crumbs={[{ name: "Get Involved" }, { name: "Volunteer" }]} />
      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
          <ImageFrame reveal="left" aspect="4 / 3" src={v.intro.image} alt="Volunteers working together" sizes="(min-width:1024px) 600px, 90vw" />
          <div>
            <SectionHeading align="left" badge={v.intro.badge} title={v.intro.title} highlight={v.intro.highlight} className="!mb-5" />
            <p data-reveal className="text-lg leading-relaxed text-ink/75">{v.intro.text}</p>
            <ul data-stagger="0.08" className="mt-6 space-y-3">{v.benefits.map((b) => <li key={b} className="flex items-center gap-3 font-bold"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-leaf text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{b}</li>)}</ul>
          </div>
        </div>
      </section>
      <Stats />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge="Roles" title="Find the role that" highlight="fits you" />
          <div data-stagger="0.1" className="grid-cards-3">
            {v.roles.map((r) => (
              <FeatureCard key={r.title} icon={r.icon} title={r.title} text={r.text}>
                <p className="mt-4 inline-block rounded-full bg-mist px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy">{r.commitment}</p>
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>
      <section id="apply" className="section-pad bg-mist">
        <div className="container-x max-w-4xl">
          <div data-reveal className="panel panel-white panel-lg">
            <h2 className="font-bold">{v.form.title}</h2><p className="mb-8 mt-2 text-ink/70">{v.form.text}</p>
            <LeadForm config={v.form} />
          </div>
        </div>
      </section>
    </>
  );
}
