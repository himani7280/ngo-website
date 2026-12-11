import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { eventsVariant, getEvent, site, absoluteUrl } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => eventsVariant.items.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const e = getEvent((await params).slug);
  if (!e) return {};
  return { title: e.title, description: e.summary, alternates: { canonical: `/events/${e.slug}` }, openGraph: { images: [{ url: e.image }], title: e.title, description: e.summary } };
}

export default async function EventPage({ params }: { params: Promise<Params> }) {
  const e = getEvent((await params).slug);
  if (!e) notFound();
  const others = eventsVariant.items.filter((x) => x.slug !== e.slug);
  const info = [{ icon: CalendarDays, label: "Date", v: e.displayDate }, { icon: MapPin, label: "Venue", v: e.location }, { icon: Ticket, label: "Entry", v: e.price }];
  return (
    <>
      <PageHeader title={e.title} image={e.image} crumbs={[{ name: "Events", path: "/events" }, { name: e.title }]} />
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-[1fr_380px]">
          <div>
            <ImageFrame reveal="" aspect="16 / 9" src={e.image} alt={e.title} priority sizes="(min-width:1024px) 800px, 100vw" />
            <div className="prose-ngo mt-10 text-lg">{e.description.map((p) => <p key={p} data-reveal>{p}</p>)}</div>
            <h2 className="mb-5 mt-10 font-bold">Agenda</h2>
            <ol data-stagger="0.1" className="space-y-3">{e.agenda.map((a, i) => <li key={a} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-extrabold text-white">{i + 1}</span><span className="font-bold">{a}</span></li>)}</ol>
          </div>
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div className="panel panel-white">
              <h2 className="mb-6 font-bold">Event details</h2>
              <ul className="space-y-5">{info.map((i) => <li key={i.label} className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-peach text-brand"><i.icon className="h-5 w-5" /></span><span><span className="block text-xs font-extrabold uppercase tracking-wider text-ink/50">{i.label}</span><span className="font-bold">{i.v}</span></span></li>)}</ul>
              <Button href="/contact" className="mt-8 w-full">Register interest</Button>
            </div>
            <div className="rounded-xl bg-mist p-6"><h3 className="mb-4 font-extrabold">More events</h3><ul className="space-y-3">{others.map((o) => <li key={o.slug}><Link href={`/events/${o.slug}`} className="block rounded-xl bg-white p-4 font-bold transition hover:text-brand">{o.title}<span className="block text-sm font-normal text-ink/60">{o.displayDate}</span></Link></li>)}</ul></div>
          </aside>
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Event", name: e.title, description: e.summary, startDate: e.date, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@type": "Place", name: e.location, address: e.location }, image: absoluteUrl(e.image), organizer: { "@type": "NGO", name: site.name, url: site.url }, url: absoluteUrl(`/events/${e.slug}`) }} />
    </>
  );
}
