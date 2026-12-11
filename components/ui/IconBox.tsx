import type { LucideIcon } from "lucide-react";
import { Icon } from "./Icon";
import { cn } from "@/data/siteData";

type Size = "sm" | "md" | "lg" | "xl";
type Props = { name?: string; icon?: LucideIcon; size?: Size; className?: string };

const sizes: Record<Size, { box: string; icon: string }> = {
  sm: { box: "h-11 w-11 rounded-lg", icon: "h-5 w-5" },
  md: { box: "h-14 w-14 rounded-xl", icon: "h-7 w-7" },
  lg: { box: "h-16 w-16 rounded-xl", icon: "h-8 w-8" },
  xl: { box: "h-20 w-20 rounded-full", icon: "h-9 w-9" }
};

/** The one icon tile used everywhere. Inverts to coral when inside a `group` that is hovered. */
export const IconBox = ({ name, icon: Cmp, size = "md", className }: Props) => {
  const s = sizes[size];
  return (
    <span className={cn("flex shrink-0 items-center justify-center bg-peach text-brand transition duration-300 hover:bg-brand hover:text-white group-hover:bg-brand group-hover:text-white", s.box, className)}>
      {Cmp ? <Cmp className={s.icon} aria-hidden="true" /> : <Icon name={name ?? "heart"} className={s.icon} />}
    </span>
  );
};
