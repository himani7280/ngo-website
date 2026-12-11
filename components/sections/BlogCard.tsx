import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import type { BlogPost } from "@/data/siteData";
import { Card } from "@/components/ui/Card";

export const BlogCard = ({ post }: { post: BlogPost }) => (
  <Card variant="media" as="article">
    <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/11] overflow-hidden" aria-label={post.title}>
      <Image src={post.image} alt={post.title} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
      <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand">{post.category}</span>
    </Link>
    <div className="flex flex-1 flex-col p-7">
      <p className="mb-3 flex items-center gap-4 text-xs font-bold text-ink/55"><span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-brand" />{post.displayDate}</span><span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-brand" />{post.readTime}</span></p>
      <h3 className="font-bold text-ink transition group-hover:text-brand"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink/70">{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-1.5 font-bold text-navy transition group-hover:gap-3 group-hover:text-brand">Read story<ArrowUpRight className="h-4 w-4" /></Link>
    </div>
  </Card>
);
