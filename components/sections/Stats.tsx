import { statsVariant } from "@/data/siteData";
import { Counter } from "@/components/ui/Counter";
import { IconBox } from "@/components/ui/IconBox";

type Props = { items?: { value: number; suffix: string; label: string; icon?: string }[]; className?: string };

export const Stats = ({ items = statsVariant.items, className = "", }: Props) => (
  <section className={`relative z-10 section-pad pt-0 ${className}`}>
    <div className="container-x">
      <div data-stagger="0.1" className={`grid grid-cols-2 gap-4 rounded-xl border border-ink/10 bg-white p-5 shadow-card sm:p-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ink/10`}>
        {items.map((s) => (
          <div key={s.label} className="flex flex-col items-center px-2 py-4 text-center sm:px-6">
            <IconBox name={s.icon ?? "heart"} size="md" className="mb-3" />
            <Counter value={s.value} suffix={s.suffix} className="font-heading text-3xl font-extrabold text-navy sm:text-4xl" />
            <p className="mt-1 text-sm font-bold text-ink/65 sm:text-[15px]">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
