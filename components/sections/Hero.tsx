"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { heroVariant, cn } from "@/data/siteData";
import { Button } from "@/components/ui/Button";

const DURATION = 6500;

export const Hero = () => {
  const { slides, primaryCta, secondaryCta } = heroVariant;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => go(i + 1), DURATION);
    return () => window.clearTimeout(t);
  }, [i, paused, go]);

  const s = slides[i];
  return (
    <section className="relative isolate flex h-[52svh] min-h-[380px] max-h-[460px] items-center lg:h-[calc((100svh-124px)*0.88)] lg:min-h-[500px] lg:max-h-[760px] overflow-hidden bg-ink text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Featured stories">
      {slides.map((sl, idx) => (
        <div key={sl.id} aria-hidden={idx !== i} className={cn("absolute inset-0 -z-20 transition-opacity duration-[1400ms]", idx === i ? "opacity-100" : "opacity-0")}>
          <Image src={sl.image} alt={sl.alt} fill priority={idx === 0} sizes="100vw" quality={80} className={cn("object-cover", idx === i && "animate-kenburns")} />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />

      <div className="container-x py-12 lg:py-28">
        <div key={s.id} className="max-w-3xl">
          <p className="eyebrow animate-rise mb-6 text-gold">{s.badge}</p>
          <h1 className="animate-rise font-bold" style={{ animationDelay: ".1s" }}>
            {s.title} <span className="text-gold italic">{s.highlight}</span>
          </h1>
          <div className="animate-rise mt-8 flex flex-wrap gap-3 sm:gap-4" style={{ animationDelay: ".4s" }}>
            <Button href={primaryCta.link}>{primaryCta.text}</Button>
            <Button href={secondaryCta.link} variant="outline" arrow={false}>{secondaryCta.text}</Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 sm:bottom-8">
        <div className="container-x flex justify-end gap-2.5">
          {slides.map((sl, idx) => (
            <button key={sl.id} type="button" aria-label={`Go to slide ${idx + 1}`} aria-current={idx === i} onClick={() => go(idx)} className={cn("h-3 rounded-full transition-all duration-300", idx === i ? "w-8 bg-gold" : "w-3 bg-white/60 hover:bg-white")} />
          ))}
        </div>
      </div>
    </section>
  );
};
