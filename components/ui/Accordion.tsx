"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/data/siteData";

export const Accordion = ({ items }: { items: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={cn("overflow-hidden rounded-2xl border bg-white transition-shadow", isOpen ? "border-brand/40 shadow-lg" : "border-ink/10")}>
            <h3>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-body text-[17px] font-bold text-ink">
                {it.q}
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300", isOpen ? "rotate-45 bg-brand text-white" : "bg-peach text-brand")}><Plus className="h-4 w-4" /></span>
              </button>
            </h3>
            <div className={cn("grid transition-[grid-template-rows] duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden"><p className="px-6 pb-6 leading-relaxed text-ink/70">{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
