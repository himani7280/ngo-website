import Image from "next/image";
import { ctaVariant as v } from "@/data/siteData";
import { Button } from "@/components/ui/Button";

type Props = { title?: string; highlight?: string; text?: string };

export const CTABanner = ({ title = v.title, highlight = v.highlight, text = v.text }: Props) => (
  <section className="relative isolate overflow-hidden py-10 text-white sm:py-12 lg:py-16">
    <Image src={v.image} alt="" fill sizes="100vw" className="-z-20 scale-110 object-cover" data-parallax="0.2" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/25" />
    <div className="container-x text-center">
      <span data-reveal className="eyebrow mb-4 justify-center text-gold">{v.badge}</span>
      <h2 data-split className="mx-auto max-w-3xl font-bold">{title} <span className="text-gold italic">{highlight}</span></h2>
      <p data-reveal className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{text}</p>
      <div data-reveal className="mt-7 flex flex-wrap justify-center gap-4">
        <Button href={v.primary.link}>{v.primary.text}</Button>
        <Button href={v.secondary.link} variant="outline" arrow={false}>{v.secondary.text}</Button>
      </div>
    </div>
  </section>
);
