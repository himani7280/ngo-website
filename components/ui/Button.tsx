import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/data/siteData";

type Variant = "gold" | "primary" | "navy" | "outline" | "light" | "ghost";
type Props = { href?: string; children: ReactNode; variant?: Variant; className?: string; arrow?: boolean; type?: "button" | "submit"; onClick?: () => void; disabled?: boolean; external?: boolean };

const variants: Record<Variant, string> = {
  gold: "bg-gold text-ink shadow-md hover:bg-gold/85",
  primary: "bg-brand text-white shadow-md hover:bg-brand-dark hover:shadow-md",
  navy: "bg-navy text-white hover:bg-ink shadow-md",
  outline: "border-2 border-white/80 text-white hover:bg-white hover:text-navy",
  light: "bg-white text-navy hover:bg-peach shadow-lg",
  ghost: "border-2 border-navy/20 text-navy hover:border-brand hover:text-brand"
};

export const Button = ({ href, children, variant = "primary", className, arrow = true, type = "button", onClick, disabled, external }: Props) => {
  const cls = cn(
    "group inline-flex items-center whitespace-nowrap justify-center gap-2 rounded-lg px-6 py-3 text-[15px] font-bold transition duration-300 hover:-translate-y-0.5 active:scale-[0.97] disabled:opacity-60 disabled:pointer-events-none",
    variants[variant], className
  );
  const inner = (<>{children}{arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}</>);
  if (href) {
    return external
      ? <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>
      : <Link href={href} className={cls}>{inner}</Link>;
  }
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{inner}</button>;
};
