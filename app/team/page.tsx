import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeamCard } from "@/components/sections/TeamCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { teamVariant as t, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("team", "/team", pageHeroes.team.image);

export default function TeamPage() {
  let n = 0;
  return (
    <>
      <PageHeader {...pageHeroes.team} crumbs={[{ name: "About", path: "/about" }, { name: "Our Team" }]} />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={t.badge} title={t.title} highlight={t.highlight} description={t.description} />
          {t.sections.map((s) => (
            <div key={s.title} className="mb-16 last:mb-0">
              <h3 data-reveal className="mb-8 flex items-center gap-4 font-bold text-navy"><span className="h-1 w-10 rounded bg-brand" />{s.title}</h3>
              <div data-stagger="0.1" className="grid-cards-4">{s.members.map((m) => <TeamCard key={m.id} member={m} index={n++} />)}</div>
            </div>
          ))}
        </div>
      </section>
      <CTABanner title="Want to be part of" highlight="our team?" text="We are always looking for passionate people, from field coordinators to volunteers." />
    </>
  );
}
