import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { programs, programsHeading } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Card } from "@/components/ui/Card";

type Props = { withHeading?: boolean; className?: string };

export const ProgramsGrid = ({ withHeading = true, className = "" }: Props) => (
  <section className={`section-pad bg-mist ${className}`}>
    <div className="container-x">
      {withHeading && <SectionHeading badge={programsHeading.badge} title={programsHeading.title} highlight={programsHeading.highlight} description={programsHeading.description} />}
      <div data-stagger="0.1" className="grid-cards-3">
        {programs.map((p) => (
          <Card key={p.slug} variant="media" href={`/programs/${p.slug}`}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={p.image} alt={`${p.title} program`} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-lg transition group-hover:rotate-6 group-hover:bg-brand group-hover:text-white"><Icon name={p.icon} /></span>
            </div>
            <div className="p-7">
              <h3 className="font-bold text-ink">{p.title}</h3>
              <p className="mt-1 text-sm font-bold uppercase tracking-wider text-brand">{p.tagline}</p>
              <p className="mt-3 leading-relaxed text-ink/70">{p.short}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-bold text-navy transition group-hover:gap-3 group-hover:text-brand">{programsHeading.readMore}<ArrowUpRight className="h-4 w-4" /></span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
