import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { topbarVariant, site, phoneHref, emailHref } from "@/data/siteData";
import { SocialLinks } from "./ui/Social";

export const Topbar = () => (
  <div className="hidden bg-ink text-[13px] text-white/85 lg:block">
    <div className="container-x flex h-10 items-center justify-between">
      <div className="flex items-center gap-6">
        <a href={phoneHref} className="flex items-center gap-2 hover:text-gold"><Phone className="h-3.5 w-3.5 text-gold" />{site.phone}</a>
        <a href={emailHref} className="flex items-center gap-2 hover:text-gold"><Mail className="h-3.5 w-3.5 text-gold" />{site.email}</a>
      </div>
      <p className="hidden xl:block">{topbarVariant.announcement} <Link href={topbarVariant.announcementLink.link} className="font-bold text-gold underline-offset-4 hover:underline">{topbarVariant.announcementLink.text}</Link></p>
      <SocialLinks itemClass="!h-7 !w-7 bg-white/10 text-white" />
    </div>
  </div>
);
