import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Counter } from "@/components/ui/Counter";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { programs, getProgram, programsSidebarCta, site, phoneHref, absoluteUrl, cn } from "@/data/siteData";
import { IconBox } from "@/components/ui/IconBox";
import { ImageFrame } from "@/components/ui/ImageFrame";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => programs.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProgram((await params).slug);
  if (!p) return {};
  return { title: `${p.title} Program`, description: p.short, alternates: { canonical: `/programs/${p.slug}` }, openGraph: { images: [{ url: p.hero }], title: `${p.title} | ${site.name}`, description: p.short } };
}

export default async function ProgramPage({ params }: { params: Promise<Params> }) {
  const p = getProgram((await params).slug);
  if (!p) notFound();

  return (
    <>
      <PageHeader title={p.title} highlight="Program" image={p.hero} crumbs={[{ name: "Programs", path: "/programs" }, { name: p.title }]} />
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-[1fr_380px]">
          <div>
            <ImageFrame reveal="" aspect="16 / 9" src={p.image} alt={p.title} priority sizes="(min-width:1024px) 800px, 100vw" />
            <h2 data-reveal className="mt-10 font-bold">{p.tagline}</h2>
            <div className="prose-ngo mt-5 text-lg">{p.paragraphs.map((t) => <p key={t} data-reveal>{t}</p>)}</div>

            <div data-stagger="0.1" className="my-10 grid grid-cols-3 gap-3 sm:gap-6">
              {p.stats.map((s) => (
                <div key={s.label} className="panel panel-navy !p-4 text-center sm:!p-6"><Counter value={s.value} suffix={s.suffix} className="font-heading text-xl font-extrabold text-gold sm:text-3xl" /><p className="mt-1 text-xs font-bold text-white/80 sm:text-sm">{s.label}</p></div>
              ))}
            </div>

            <h3 data-reveal className="mb-6 font-bold">What we do</h3>
            <div data-stagger="0.1" className="grid gap-5 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <div key={h.title} className="group flex gap-4 rounded-xl border border-ink/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <IconBox name={h.icon} size="md" />
                  <div><h4 className="font-extrabold">{h.title}</h4><p className="mt-1 text-ink/70">{h.text}</p></div>
                </div>
              ))}
            </div>

            <h3 data-reveal className="mb-6 mt-12 font-bold">From the field</h3>
            <div data-stagger="0.12" className="grid grid-cols-2 gap-4">
              {p.gallery.map((g, i) => <div key={g} className={cn("relative overflow-hidden rounded-xl", i === 0 ? "col-span-2 aspect-[16/8]" : "aspect-[4/3]")}><Image src={g} alt={`${p.title} in action ${i + 1}`} fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover transition duration-700 hover:scale-105" /></div>)}
            </div>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-card">
              <h3 className="bg-navy px-7 py-5 font-bold text-white">All Programs</h3>
              <ul className="p-3">{programs.map((x) => (
                <li key={x.slug}><Link href={`/programs/${x.slug}`} className={cn("flex items-center justify-between rounded-2xl px-5 py-3.5 font-bold transition", x.slug === p.slug ? "bg-brand text-white" : "text-ink/75 hover:bg-peach/60 hover:text-brand")}>{x.title}<ChevronRight className="h-4 w-4" /></Link></li>
              ))}</ul>
            </div>
            <div className="rounded-xl bg-brand p-8 text-white">
              <h3 className="font-bold">{programsSidebarCta.title}</h3><p className="mt-3 text-white/90">{programsSidebarCta.text}</p>
              <a href={phoneHref} className="mt-5 flex items-center gap-3 font-extrabold"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand"><Phone className="h-5 w-5" /></span>{site.phone}</a>
              <Button href="/contact" variant="light" className="mt-6">{programsSidebarCta.button}</Button>
            </div>
          </aside>
        </div>
      </section>

      <CTABanner />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `${p.title} Program`, description: p.short, provider: { "@type": "NGO", name: site.name, url: site.url }, url: absoluteUrl(`/programs/${p.slug}`), image: absoluteUrl(p.image) }} />
    </>
  );
}
