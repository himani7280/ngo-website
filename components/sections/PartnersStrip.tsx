import { partnersVariant as v } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const PartnersStrip = () => {
  const row = [...v.items, ...v.items];
  return (
    <section className="section-pad overflow-hidden pt-0">
      <div className="container-x"><SectionHeading badge={v.badge} title={v.title} highlight={v.highlight} /></div>
      <div className="relative [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
          {row.map((name, idx) => (
            <li key={`${name}-${idx}`} aria-hidden={idx >= v.items.length} className="flex h-20 min-w-[220px] items-center justify-center rounded-2xl border border-ink/10 bg-white px-8 font-heading text-lg font-bold text-navy/70 transition hover:border-brand hover:text-brand">{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
