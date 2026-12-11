import Image from "next/image";
import { Check } from "lucide-react";
import { aboutVariant } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const AboutIntro = () => {
  const a = aboutVariant;
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="dot-pattern absolute right-0 top-10 -z-10 h-64 w-64 opacity-70" />
      <div className="container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-[560px]" data-reveal="left">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl  shadow-lg">
            <Image src={a.images.main} alt="Children studying together in a village" fill sizes="(min-width:1024px) 560px, 90vw" className="scale-110 object-cover" data-parallax="0.1" />
          </div>
          <div className="absolute -bottom-10 -right-4 hidden aspect-square w-[48%] overflow-hidden rounded-2xl border-8 border-cream shadow-lg sm:block">
            <Image src={a.images.small} alt="Smiling children" fill sizes="280px" className="object-cover" />
          </div>
          <div className="absolute -left-4 bottom-12 rounded-xl bg-brand px-6 py-5 text-white shadow-lg">
            <p className="font-heading text-4xl font-extrabold">{a.badgeCard.number}</p>
            <p className="text-sm font-bold">{a.badgeCard.label}</p>
          </div>
        </div>
        <div>
          <SectionHeading align="left" badge={a.badge} title={a.title} highlight={a.highlight} className="!mb-6" />
          {a.paragraphs.map((p) => <p key={p} data-reveal className="mb-4 text-lg leading-relaxed text-ink/75">{p}</p>)}
          <ul data-stagger="0.08" className="my-8 grid gap-3 sm:grid-cols-2">
            {a.checklist.map((c) => (
              <li key={c} className="flex items-start gap-3 font-bold text-ink"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{c}</li>
            ))}
          </ul>
          <div data-reveal className="flex flex-wrap items-center gap-6">
            <Button href={a.cta.link}>{a.cta.text}</Button>
            <div className="border-l-4 border-gold pl-4"><p className="font-heading text-lg font-bold text-navy">{a.founder.name}</p><p className="text-sm text-ink/60">{a.founder.role}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};
