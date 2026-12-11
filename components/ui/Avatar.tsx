import { cn } from "@/data/siteData";

const tones = ["bg-navy", "bg-brand", "bg-leaf", "bg-navy-soft"];
export const initials = (name: string): string => name.replace(/^(Dr\.?|Mr\.?|Ms\.?)\s+/i, "").split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export const Avatar = ({ name, index = 0, className }: { name: string; index?: number; className?: string }) => (
  <div aria-hidden="true" className={cn("flex items-center justify-center font-heading font-bold text-white", tones[index % tones.length], className)}>
    {initials(name)}
  </div>
);
