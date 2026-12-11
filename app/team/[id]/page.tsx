import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Quote } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamPhoto } from "@/components/ui/TeamPhoto";
import { SocialIcon } from "@/components/ui/Social";
import { TeamCard } from "@/components/sections/TeamCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { allMembers, getMember, pageHeroes, site, absoluteUrl } from "@/data/siteData";

type Params = { id: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => allMembers().map((m) => ({ id: m.id }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const m = getMember((await params).id);
  if (!m) return {};
  return { title: `${m.name} - ${m.role}`, description: m.bio, alternates: { canonical: `/team/${m.id}` } };
}

export default async function TeamMemberPage({ params }: { params: Promise<Params> }) {
  const m = getMember((await params).id);
  if (!m) notFound();
  const others = allMembers().filter((x) => x.id !== m.id).slice(0, 4);
  const idx = allMembers().findIndex((x) => x.id === m.id);
  return (
    <>
      <PageHeader title={m.name} image={pageHeroes.team.image} crumbs={[{ name: "Our Team", path: "/team" }, { name: m.name }]} />
      <section className="section-pad">
        <div className="container-x grid items-start gap-10 lg:gap-16 lg:grid-cols-[400px_1fr]">
          <div data-reveal="left"><TeamPhoto id={m.id} name={m.name} index={idx} textSize="text-8xl" className="rounded-xl shadow-lg" /></div>
          <div data-reveal>
            <h2 className="font-bold">{m.name}</h2>
            <p className="mt-2 text-lg font-bold text-brand">{m.role}, {site.name}</p>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">{m.bio}</p>
            <div className="relative mt-8 rounded-xl bg-peach p-8"><Quote className="absolute right-6 top-6 h-10 w-10 text-brand/30" /><p className="font-heading text-xl italic text-navy">&ldquo;Our work is only as strong as the trust we build with every family.&rdquo;</p></div>
            <ul className="mt-8 flex gap-3">{(["linkedin", "x", "facebook"] as const).map((k) => <li key={k}><a href={m.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on ${k}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white transition hover:bg-brand"><SocialIcon name={k} /></a></li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section-pad bg-mist pt-0">
        <div className="container-x pt-20"><h3 className="mb-8 font-bold">Meet more of the team</h3>
          <div data-stagger="0.1" className="grid-cards-4">{others.map((o, i) => <TeamCard key={o.id} member={o} index={i + 1} />)}</div></div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: m.name, jobTitle: m.role, worksFor: { "@type": "NGO", name: site.name }, url: absoluteUrl(`/team/${m.id}`) }} />
    </>
  );
}
