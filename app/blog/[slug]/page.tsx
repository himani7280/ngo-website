import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, User } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { BlogCard } from "@/components/sections/BlogCard";
import { blogVariant, getPost, site, absoluteUrl } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => blogVariant.items.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, authors: [{ name: p.author }], openGraph: { type: "article", publishedTime: p.date, authors: [p.author], images: [{ url: p.image }], title: p.title, description: p.excerpt } };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const more = blogVariant.items.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <PageHeader title={p.title} image={p.image} crumbs={[{ name: "Blog", path: "/blog" }, { name: p.category }]} />
      <article className="section-pad">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-[1fr_340px]">
          <div>
            <ImageFrame reveal="" aspect="16 / 9" src={p.image} alt={p.title} priority sizes="(min-width:1024px) 800px, 100vw" />
            <p className="mt-6 flex flex-wrap gap-5 text-sm font-bold text-ink/60"><span className="flex items-center gap-1.5"><User className="h-4 w-4 text-brand" />{p.author}</span><span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand" /><time dateTime={p.date}>{p.displayDate}</time></span><span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" />{p.readTime}</span></p>
            <div className="mt-8 text-lg">
              {p.content.map((b, i) => b.type === "heading" ? <h2 key={i} className="mb-4 mt-10 font-bold">{b.text}</h2>
                : b.type === "quote" ? <blockquote key={i} className="my-8 rounded-xl border-l-8 border-brand bg-peach/60 p-8 font-heading text-2xl italic text-navy">&ldquo;{b.text}&rdquo;</blockquote>
                : <p key={i} className="prose-ngo mb-5 leading-[1.9] text-ink/75">{b.text}</p>)}
            </div>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="panel panel-white"><h2 className="mb-5 font-extrabold">Recent stories</h2>
              <ul className="space-y-5">{more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`} className="group flex gap-4"><span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl"><Image src={m.image} alt="" fill sizes="80px" className="object-cover transition group-hover:scale-110" /></span><span><span className="block font-bold leading-snug group-hover:text-brand">{m.title}</span><span className="text-xs text-ink/55">{m.displayDate}</span></span></Link></li>)}</ul></div>
          </aside>
        </div>
      </article>
      <section className="section-pad bg-mist"><div className="container-x"><h2 className="mb-8 font-bold">Keep reading</h2><div className="grid gap-7 md:grid-cols-3">{more.map((m) => <BlogCard key={m.slug} post={m} />)}</div></div></section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, image: absoluteUrl(p.image), datePublished: p.date, author: { "@type": "Person", name: p.author }, publisher: { "@type": "NGO", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl(site.logo) } }, mainEntityOfPage: absoluteUrl(`/blog/${p.slug}`) }} />
    </>
  );
}
