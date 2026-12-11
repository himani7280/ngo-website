import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { absoluteUrl } from "@/data/siteData";

type Crumb = { name: string; path?: string };
type Props = { title: string; highlight?: string; image: string; crumbs?: Crumb[] };

export const PageHeader = ({ title, highlight, image, crumbs = [] }: Props) => {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  const ld = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.path ? { item: absoluteUrl(c.path) } : {}) }))
  };
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-14 pt-16 text-white sm:pb-20 sm:pt-24">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image src={image} alt="" fill priority sizes="100vw" quality={75} className="scale-110 object-cover" data-parallax="0.18" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/10" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="animate-rise mb-5 flex flex-wrap items-center gap-1.5 text-sm text-white/75">
          {all.map((c, i) => (
            <span key={c.name} className="flex items-center gap-1.5">
              {c.path && i < all.length - 1 ? <Link href={c.path} className="hover:text-gold">{c.name}</Link> : <span className="text-gold">{c.name}</span>}
              {i < all.length - 1 && <ChevronRight className="h-3.5 w-3.5" />}
            </span>
          ))}
        </nav>
        <h1 className="animate-rise font-bold" style={{ animationDelay: ".08s" }}>
          {title} {highlight && <span className="text-gold">{highlight}</span>}
        </h1>
      </div>
      <JsonLd data={ld} />
    </section>
  );
};
