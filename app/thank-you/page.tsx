import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { thankYouVariant as v } from "@/data/siteData";

export const metadata: Metadata = { title: "Thank You", robots: { index: false, follow: false } };

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const msg = v.messages[type ?? "default"] ?? v.messages.default;
  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden py-24">
      <div className="container-x relative max-w-2xl text-center">
        <span className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-leaf text-white"><CheckCircle2 className="h-12 w-12" /></span>
        <h1 className="animate-rise font-bold">{v.titleStart} <span className="text-brand">{v.titleHighlight}</span></h1>
        <p className="animate-rise mt-6 text-lg leading-relaxed text-ink/75" style={{ animationDelay: ".15s" }}>{msg}</p>
        <div className="animate-rise mt-10 flex flex-wrap justify-center gap-4" style={{ animationDelay: ".3s" }}>
          <Button href={v.buttons[0].link}>{v.buttons[0].text}</Button>
          <Link href={v.buttons[1].link} className="rounded-full border-2 border-navy/20 px-7 py-3.5 font-bold text-navy transition hover:border-brand hover:text-brand">{v.buttons[1].text}</Link>
        </div>
      </div>
    </section>
  );
}
