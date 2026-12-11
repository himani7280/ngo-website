"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonialsVariant as v, cn } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

export const Testimonials = () => {
  const items = v.items;
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (hover) return;
    const t = window.setInterval(() => setI((p) => (p + 1) % items.length), 6000);
    return () => window.clearInterval(t);
  }, [hover, items.length]);

  return (
    <section className="section-pad relative overflow-hidden bg-peach/50">
      <Quote className="absolute left-8 top-16 h-40 w-40 text-brand/10" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading badge={v.badge} title={v.title} highlight={v.highlight} />
        <div className="mx-auto max-w-4xl" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div className="grid">
            {items.map((t, idx) => (
              <figure key={t.id} aria-hidden={idx !== i} className={cn("col-start-1 row-start-1 flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-md transition duration-700 sm:p-10", idx === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0")}>
                <div className="mb-4 flex gap-1 text-gold">{Array.from({ length: t.rating }).map((_, s) => <Star key={s} className="h-5 w-5 fill-current" />)}</div>
                <blockquote className="font-heading text-xl font-medium leading-relaxed text-ink sm:text-2xl">&ldquo;{t.comment}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <Image src={t.image} alt={t.name} width={112} height={112} className="h-14 w-14 rounded-full object-cover ring-2 ring-brand/30" />
                  <span className="text-left"><span className="block font-bold text-ink">{t.name}</span><span className="text-sm text-ink/60">{t.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center gap-5">
            <button type="button" aria-label="Previous testimonial" onClick={() => setI((i - 1 + items.length) % items.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow transition hover:bg-brand hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
            <div className="flex gap-2">{items.map((t, idx) => <button key={t.id} type="button" aria-label={`Testimonial ${idx + 1}`} onClick={() => setI(idx)} className={cn("h-2.5 rounded-full transition-all", idx === i ? "w-8 bg-brand" : "w-2.5 bg-navy/25")} />)}</div>
            <button type="button" aria-label="Next testimonial" onClick={() => setI((i + 1) % items.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow transition hover:bg-brand hover:text-white"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </section>
  );
};
