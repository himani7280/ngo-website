import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/data/siteData";
import { IconBox } from "./IconBox";

type Variant = "media" | "feature";
type CardProps = { variant?: Variant; href?: string; className?: string; children: ReactNode; as?: "div" | "article" | "li" };

const base = "group transition duration-300 hover:-translate-y-1";
const variants: Record<Variant, string> = {
  media: "flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-card duration-300",
  feature: "rounded-xl border border-ink/10 bg-white p-6 hover:border-brand/50 hover:shadow-card sm:p-7"
};

/** The one card shell. `media` = image on top, `feature` = padded icon card. */
export const Card = ({ variant = "feature", href, className, children, as: Tag = "div" }: CardProps) => {
  const cls = cn(base, variants[variant], href && "block", className);
  return href ? <Link href={href} className={cls}>{children}</Link> : <Tag className={cls}>{children}</Tag>;
};

type FeatureProps = { icon?: string; title: string; text: string; center?: boolean; href?: string; className?: string; children?: ReactNode };

/** Icon + title + text card (values, perks, roles, ways to partner...). */
export const FeatureCard = ({ icon, title, text, center, href, className, children }: FeatureProps) => (
  <Card href={href} className={cn(center && "text-center", className)}>
    {icon && <IconBox name={icon} className={cn("mb-5", center && "mx-auto")} />}
    <h3 className="font-bold text-ink">{title}</h3>
    <p className="mt-2 leading-relaxed text-ink/70">{text}</p>
    {children}
  </Card>
);
