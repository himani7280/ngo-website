import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Avatar } from "./Avatar";
import { cn } from "@/data/siteData";

const photoPath = (id: string): string | null => {
  const rel = `/images/team/${id}.webp`;
  return fs.existsSync(path.join(process.cwd(), "public", rel)) ? rel : null;
};

/** Team portrait: uses public/images/team/<id>.webp when it exists, otherwise a monogram. */
export const TeamPhoto = ({ id, name, index = 0, className, textSize = "text-7xl" }: { id: string; name: string; index?: number; className?: string; textSize?: string }) => {
  const src = photoPath(id);
  if (!src) return <Avatar name={name} index={index} className={cn("aspect-square w-full", textSize, className)} />;
  return (
    <div className={cn("relative aspect-square w-full overflow-hidden", className)}>
      <Image src={src} alt={name} fill sizes="(min-width:1024px) 400px, 90vw" quality={85} className="object-cover" />
    </div>
  );
};
