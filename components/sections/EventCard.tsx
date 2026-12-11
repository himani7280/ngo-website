import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { EventItem } from "@/data/siteData";
import { Card } from "@/components/ui/Card";

export const EventCard = ({ event: e }: { event: EventItem }) => {
  const [day, mon] = e.displayDate.split(" ");
  return (
    <Card variant="media" as="article">
      <Link href={`/events/${e.slug}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={e.title}>
        <Image src={e.image} alt={e.title} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute left-4 top-4 rounded-2xl bg-white px-4 py-2 text-center shadow-lg"><p className="font-heading text-2xl font-extrabold leading-none text-brand">{day}</p><p className="text-xs font-bold uppercase text-ink/70">{mon}</p></div>
        <span className="absolute bottom-4 right-4 rounded-full bg-navy px-3.5 py-1 text-xs font-bold text-white">{e.category}</span>
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-bold text-ink transition group-hover:text-brand"><Link href={`/events/${e.slug}`}>{e.title}</Link></h3>
        <p className="mt-3 flex-1 text-ink/70">{e.summary}</p>
        <ul className="mt-5 space-y-2 text-sm font-semibold text-ink/65"><li className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand" />{e.displayDate}</li><li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" />{e.location}</li></ul>
      </div>
    </Card>
  );
};
