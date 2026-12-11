import { Newspaper, Mail, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { mediaPage as v, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("media", "/media", pageHeroes.media.image);

export default function MediaPage() {
  return (
    <>
      <PageHeader {...pageHeroes.media} crumbs={[{ name: "Media" }, { name: "Press & Media" }]} />
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading align="left" badge={v.badge} title={v.title} highlight={v.highlight} className="!mb-8" />
            <ul data-stagger="0.1" className="space-y-5">{v.releases.map((r) => (
              <li key={r.title} className="panel panel-white flex gap-5 transition hover:shadow-lg"><span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-peach text-brand"><Newspaper className="h-7 w-7" /></span><div><p className="text-xs font-extrabold uppercase tracking-wider text-brand">{r.date}</p><h3 className="mt-1 font-bold">{r.title}</h3><p className="mt-2 text-ink/70">{r.text}</p></div></li>))}</ul>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div data-reveal className="panel panel-navy"><h2 className="font-bold">{v.kit.title}</h2><p className="mb-6 mt-3 text-white/80">{v.kit.text}</p><Button href={`mailto:${v.contact.email}?subject=Media kit request`} external>{v.kit.button}</Button></div>
            <div data-reveal className="panel panel-white"><h2 className="mb-4 font-bold">{v.contact.title}</h2><p className="font-bold">{v.contact.name}</p><a href={`mailto:${v.contact.email}`} className="mt-3 flex items-center gap-2 hover:text-brand"><Mail className="h-4 w-4 text-brand" />{v.contact.email}</a><a href={`tel:${v.contact.phone.replace(/\s/g, "")}`} className="mt-2 flex items-center gap-2 hover:text-brand"><Phone className="h-4 w-4 text-brand" />{v.contact.phone}</a></div>
          </aside>
        </div>
      </section>
    </>
  );
}
