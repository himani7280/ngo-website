import { workProcessVariant as v } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export const WorkProcess = () => (
  <section className="section-pad relative overflow-hidden bg-navy text-white">
    <div className="dot-pattern absolute inset-0 opacity-20 [background-image:radial-gradient(rgb(255_255_255/.25)_1.5px,transparent_1.5px)]" />
    <div className="container-x relative">
      <SectionHeading light badge={v.badge} title={v.title} highlight={v.highlight} />
      <div data-stagger="0.15" className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="absolute left-[12%] right-[12%] top-10 hidden border-t-2 border-dashed border-white/25 lg:block" />
        {v.steps.map((s, i) => (
          <div key={s.title} className="group relative text-center">
            <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white text-brand shadow-lg transition duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
              <Icon name={s.icon} className="h-9 w-9" />
              <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-gold font-heading text-sm font-extrabold text-ink">{i + 1}</span>
            </div>
            <h3 className="mb-3 font-bold">{s.title}</h3>
            <p className="leading-relaxed text-white/75">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
