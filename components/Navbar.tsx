"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, HeartHandshake } from "lucide-react";
import { headerVariant, site, cn } from "@/data/siteData";
import { Button } from "@/components/ui/Button";

export const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [sub, setSub] = useState<string | null>(null);
  const [closedMenu, setClosedMenu] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));
  const { navLinks, button } = headerVariant;

  return (
    <header className={cn("sticky top-0 z-50 w-full transition-all duration-500", scrolled ? "bg-white/90 shadow-md backdrop-blur-xl" : "bg-white")}>
      <div className={cn("container-x flex items-center justify-between transition-all duration-500", scrolled ? "h-[68px]" : "h-[84px]")}>
        <Link href="/" aria-label={`${site.name} home`} className="flex items-center">
          <Image src={site.logo} alt={site.name} width={1400} height={431} priority className={cn("w-auto transition-all duration-500", scrolled ? "h-11" : "h-12 sm:h-14")} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => (
            <div key={l.name} className="group relative" onMouseLeave={() => setClosedMenu(null)}>
              <Link href={l.path} className={cn("flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-bold transition-colors hover:text-brand", isActive(l.path) ? "text-brand" : "text-ink")}>
                {l.name}{l.children && <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />}
              </Link>
              {l.children && (
                <div className={cn("invisible absolute left-1/2 top-full w-[240px] -translate-x-1/2 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100", closedMenu === l.name && "!invisible !opacity-0")}>
                  <ul className="overflow-hidden rounded-2xl border border-ink/5 bg-white p-2 shadow-lg">
                    {l.children.map((c) => (
                      <li key={c.path + c.name}>
                        <Link href={c.path} onClick={(e) => { setClosedMenu(l.name); e.currentTarget.blur(); }} className="block rounded-xl px-4 py-2.5 text-[15px] font-bold text-ink transition hover:bg-peach/60 hover:text-brand">{c.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href={button.link} arrow={false} className="max-sm:hidden"><HeartHandshake className="h-4 w-4" />{button.text}</Button>
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpenAt(pathname)} className="flex h-11 w-11 items-center justify-center rounded-lg bg-peach text-navy transition hover:bg-brand hover:text-white xl:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer: slides in from the left, never full width */}
      <div aria-hidden={!open} onClick={() => setOpenAt(null)} className={cn("fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 xl:hidden", open ? "opacity-100" : "pointer-events-none opacity-0")} />
      <aside aria-label="Mobile menu" className={cn("fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-[320px] flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 xl:hidden", open ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <Link href="/" onClick={() => setOpenAt(null)} aria-label={`${site.name} home`}><Image src={site.logo} alt="" width={1400} height={431} className="h-10 w-auto" /></Link>
          <button type="button" aria-label="Close menu" onClick={() => setOpenAt(null)} className="flex h-10 w-10 items-center justify-center rounded-lg bg-peach text-navy transition hover:bg-brand hover:text-white"><X className="h-5 w-5" /></button>
        </div>
        <ul className="flex-1 px-5 py-2">
          {navLinks.map((l) => (
            <li key={l.name} className="border-b border-ink/5">
              {l.children ? (
                <>
                  <button type="button" onClick={() => setSub(sub === l.name ? null : l.name)} aria-expanded={sub === l.name} className="flex w-full items-center justify-between py-3.5 text-base font-bold text-ink">
                    {l.name}<ChevronDown className={cn("h-4 w-4 transition", sub === l.name && "rotate-180 text-brand")} />
                  </button>
                  <div className={cn("grid transition-all duration-300", sub === l.name ? "grid-rows-[1fr] pb-2" : "grid-rows-[0fr]")}>
                    <ul className="overflow-hidden pl-3">
                      {l.children.map((c) => <li key={c.path + c.name}><Link href={c.path} onClick={() => setOpenAt(null)} className="block py-2 text-[15px] text-ink/75 hover:text-brand">{c.name}</Link></li>)}
                    </ul>
                  </div>
                </>
              ) : (
                <Link href={l.path} onClick={() => setOpenAt(null)} className={cn("block py-3.5 text-base font-bold", isActive(l.path) ? "text-brand" : "text-ink")}>{l.name}</Link>
              )}
            </li>
          ))}
        </ul>
        <div className="p-5"><Button href={button.link} arrow={false} className="w-full"><HeartHandshake className="h-4 w-4" />{button.text}</Button></div>
      </aside>
    </header>
  );
};
