"use client";
import { useState } from "react";
import type { BlogPost } from "@/data/siteData";
import { BlogCard } from "./BlogCard";
import { FilterTabs } from "@/components/ui/FilterTabs";

export const BlogList = ({ categories, items }: { categories: string[]; items: BlogPost[] }) => {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? items : items.filter((p) => p.category === cat);
  return (
    <>
      <FilterTabs items={categories} active={cat} onChange={setCat} />
      <div key={cat} className="grid-cards-3">
        {list.map((p, i) => <div key={p.slug} className="animate-rise" style={{ animationDelay: `${i * 70}ms` }}><BlogCard post={p} /></div>)}
        {list.length === 0 && <p className="col-span-full text-center text-ink/60">No stories in this category yet.</p>}
      </div>
    </>
  );
};
