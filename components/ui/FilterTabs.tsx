import { cn } from "@/data/siteData";

type Props = { items: string[]; active: string; onChange: (v: string) => void };

export const FilterTabs = ({ items, active, onChange }: Props) => (
  <div className="mb-10 flex flex-wrap justify-center gap-3">
    {items.map((c) => (
      <button key={c} type="button" aria-pressed={active === c} onClick={() => onChange(c)}
        className={cn("rounded-lg px-5 py-2.5 text-sm font-extrabold transition", active === c ? "bg-brand text-white shadow-lg" : "bg-white text-navy shadow-sm hover:text-brand")}>{c}</button>
    ))}
  </div>
);
