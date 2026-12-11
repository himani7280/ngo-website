import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Clock, MapPin, Users } from "lucide-react";
import { formatUSD, type Project } from "@/data/siteData";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Card } from "@/components/ui/Card";

export const ProjectCard = ({ project: p, button }: { project: Project; button: string }) => {
  const pct = Math.round((p.raised / p.goal) * 100);
  return (
    <Card variant="media" as="article">
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-brand px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white">{p.program}</span>
        <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ink"><Clock className="h-3.5 w-3.5 text-brand" />{p.daysLeft} days left</span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="mb-2 flex items-center gap-1.5 text-sm text-ink/60"><MapPin className="h-4 w-4 text-brand" />{p.location}</p>
        <h3 className="font-bold text-ink">{p.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-ink/70">{p.description}</p>
        <div className="mt-6">
          <div className="mb-2 flex items-end justify-between text-sm"><span className="font-extrabold text-navy">{formatUSD(p.raised)} <span className="font-semibold text-ink/50">raised</span></span><span className="font-extrabold text-brand">{pct}%</span></div>
          <ProgressBar value={pct} />
          <div className="mt-3 flex justify-between text-xs font-bold text-ink/60"><span>Goal {formatUSD(p.goal)}</span><span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{p.donors} donors</span></div>
        </div>
        <Button href={`/donate?project=${p.id}`} variant="navy" arrow={false} className="mt-6">{button}</Button>
      </div>
    </Card>
  );
};
