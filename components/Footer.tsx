import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { footerVariant, site, phoneHref, emailHref } from "@/data/siteData";

export const Footer = () => (
  <footer className="bg-ink text-sm text-white/75">
    <div className="container-x pb-4 pt-9 md:pt-10">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" aria-label={`${site.name} home`} className="mb-4 inline-flex"><Image src={site.logoLight} alt={site.name} width={1400} height={431} className="h-12 w-auto" /></Link>
          <p className="max-w-sm leading-relaxed">{footerVariant.about}</p>
          <ul className="mt-4 space-y-2">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{site.address}</li>
            <li><a href={phoneHref} className="flex gap-2.5 hover:text-gold"><Phone className="h-4 w-4 shrink-0 text-gold" />{site.phone}</a></li>
            <li><a href={emailHref} className="flex gap-2.5 hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" />{site.email}</a></li>
          </ul>
        </div>
        {footerVariant.columns.map((c) => (
          <div key={c.title}>
            <h3 className="mb-3 font-heading text-base font-bold text-white">{c.title}</h3>
            <ul className="space-y-2">
              {c.links.map((l) => <li key={l.path}><Link href={l.path} className="transition hover:text-gold">{l.name}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 pb-28 text-xs sm:flex-row sm:pb-4 sm:pr-40">
        <p>Copyright &copy; {new Date().getFullYear()} {footerVariant.copyright} Powered by <a href="https://lestow.com" target="_blank" rel="noopener noreferrer" className="font-bold text-gold hover:underline">Lestow</a></p>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          {footerVariant.legal.map((l) => <li key={l.path} className="whitespace-nowrap"><Link href={l.path} className="hover:text-gold">{l.name}</Link></li>)}
        </ul>
      </div>
    </div>
  </footer>
);
