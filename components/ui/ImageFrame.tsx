import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/data/siteData";

type Props = {
  src: string; alt: string; aspect?: string; sizes?: string; priority?: boolean; reveal?: string;
  flat?: boolean; zoom?: boolean; parallax?: number; className?: string; imgClassName?: string; children?: ReactNode;
};

/** The one framed photo used everywhere: rounded, shadowed, fixed aspect ratio. */
export const ImageFrame = ({ src, alt, aspect = "4 / 3", sizes = "(min-width:1024px) 600px, 90vw", priority, reveal, flat, zoom, parallax, className, imgClassName, children }: Props) => (
  <div data-reveal={reveal} style={{ aspectRatio: aspect }} className={cn("relative overflow-hidden rounded-xl", !flat && "shadow-lg", className)}>
    <Image src={src} alt={alt} fill priority={priority} sizes={sizes} data-parallax={parallax}
      className={cn("object-cover", parallax ? "scale-110" : "", zoom && "transition duration-700 hover:scale-105", imgClassName)} />
    {children}
  </div>
);
