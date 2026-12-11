"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export const ScrollEffects = () => {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("anim")) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      try {
        // Reveal on scroll
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          const kind = el.dataset.reveal || "up";
          const from: gsap.TweenVars = { opacity: 0 };
          if (kind === "up" || kind === "") from.y = 48;
          if (kind === "left") from.x = -70;
          if (kind === "right") from.x = 70;
          if (kind === "zoom") from.scale = 0.88;
          gsap.fromTo(el, from, {
            opacity: 1, x: 0, y: 0, scale: 1, duration: 0.95, ease: "power3.out", delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 90%", once: true }
          });
        });

        // Staggered children
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((parent) => {
          gsap.fromTo(Array.from(parent.children), { opacity: 0, y: 50 }, {
            opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: Number(parent.dataset.stagger) || 0.12,
            scrollTrigger: { trigger: parent, start: "top 88%", once: true }
          });
        });

        // Parallax images
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset.parallax) || 0.15;
          gsap.fromTo(el, { yPercent: -amt * 50 }, { yPercent: amt * 50, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // Counters
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count); const suffix = el.dataset.suffix || "";
          const dec = end % 1 !== 0; const o = { v: 0 };
          el.textContent = `0${suffix}`;
          gsap.to(o, { v: end, duration: 2.2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%", once: true },
            onUpdate: () => { el.textContent = (dec ? o.v.toFixed(1) : fmt(o.v)) + suffix; } });
        });

        // Progress bars
        gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((el) => {
          gsap.fromTo(el, { width: "0%" }, { width: `${el.dataset.bar}%`, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 95%", once: true } });
        });

        // Timeline line
        gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
          gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 70%", scrub: true } });
        });

        // Headline word reveal (after fonts load)
        document.fonts.ready.then(() => {
          gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
            const s = new SplitText(el, { type: "lines", mask: "lines", linesClass: "split-line" });
            splits.push(s);
            s.masks.forEach((m) => { const box = m as HTMLElement; box.style.paddingBlock = "0.14em"; box.style.marginBlock = "-0.14em"; });
            el.style.visibility = "visible";
            gsap.from(s.lines, { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
          });
          ScrollTrigger.refresh();
        });
      } catch {
        root.classList.remove("anim");
      }
    });

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { window.clearTimeout(t); splits.forEach((s) => s.revert()); ctx.revert(); };
  }, [pathname]);

  return null;
};
