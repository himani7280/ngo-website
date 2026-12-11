import { cn } from "@/data/siteData";

type Props = { badge?: string; title: string; highlight?: string; description?: string; align?: "left" | "center"; light?: boolean; className?: string; as?: "h1" | "h2" };

/** The one section heading: eyebrow + title + optional intro. Left aligned by default (editorial), centered on request. */
export const SectionHeading = ({ badge, title, highlight, description, align = "left", light, className, as: Tag = "h2" }: Props) => (
  <div className={cn("mb-6 max-w-3xl md:mb-7", align === "center" && "mx-auto text-center", className)}>
    {badge && (
      <p data-reveal className={cn("eyebrow mb-4", align === "center" && "justify-center", light ? "text-gold" : "text-brand")}>{badge}</p>
    )}
    <Tag data-split className={cn("font-bold", light ? "text-white" : "text-ink")}>
      {title}{highlight && <> <span className={cn("italic", light ? "text-gold" : "text-brand")}>{highlight}</span></>}
    </Tag>
    {description && <p data-reveal data-delay="0.1" className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-white/80" : "text-ink/70")}>{description}</p>}
  </div>
);
