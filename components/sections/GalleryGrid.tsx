"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryItem } from "@/data/siteData";
import { cn } from "@/data/siteData";
import { FilterTabs } from "@/components/ui/FilterTabs";

/** Wide/normal pattern chosen from the item count so every row is completely filled, whichever filter is active. */
const layoutFor = (n: number): ("wide" | "normal")[] => {
  const out: ("wide" | "normal")[] = [];
  let rem = n;
  let flip = false;
  while (rem > 0) {
    if (rem === 1) out.push("wide");
    else if (rem === 2 || rem === 5) { out.push("wide", "wide"); rem -= 2; continue; }
    else if (rem === 4) out.push("normal", "normal", "normal", "normal");
    else out.push(...(flip ? (["normal", "normal", "wide"] as const) : (["wide", "normal", "normal"] as const)));
    rem -= rem === 1 ? 1 : rem === 4 ? 4 : 3;
    flip = !flip;
  }
  return out;
};

export const GalleryGrid = ({ categories, items }: { categories: string[]; items: GalleryItem[] }) => {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = cat === "All" ? items : items.filter((i) => i.category === cat);

  const shape = layoutFor(list.length);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [open, step]);

  return (
    <>
      <FilterTabs items={categories} active={cat} onChange={setCat} />
      <div className="grid auto-rows-[170px] grid-cols-2 gap-4 sm:auto-rows-[210px] lg:auto-rows-[240px] lg:grid-cols-4" key={cat}>
        {list.map((g, i) => (
          <button key={g.src} type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${g.alt}`}
            className={cn("group relative animate-rise overflow-hidden rounded-xl", shape[i] === "wide" && "col-span-2")} style={{ animationDelay: `${i * 50}ms` }}>
            <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
            <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/80 via-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100"><span className="text-left text-sm font-bold text-white">{g.category}</span><Expand className="h-5 w-5 text-white" /></span>
          </button>
        ))}
      </div>
      {open !== null && list[open] && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4" onClick={() => setOpen(null)}>
          <button type="button" aria-label="Close" className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand" onClick={() => setOpen(null)}><X className="h-6 w-6" /></button>
          <button type="button" aria-label="Previous photo" className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand sm:left-8" onClick={(e) => { e.stopPropagation(); step(-1); }}><ChevronLeft className="h-6 w-6" /></button>
          <figure className="relative h-[80vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={list[open].src} alt={list[open].alt} fill sizes="100vw" quality={85} className="object-contain" />
            <figcaption className="absolute -bottom-2 left-0 right-0 text-center text-sm text-white/80">{list[open].alt}</figcaption>
          </figure>
          <button type="button" aria-label="Next photo" className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand sm:right-8" onClick={(e) => { e.stopPropagation(); step(1); }}><ChevronRight className="h-6 w-6" /></button>
        </div>
      )}
    </>
  );
};
