import { Quote, Trophy, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { successStories as v, pageHeroes, pageMeta } from "@/data/siteData";
import { ImageFrame } from "@/components/ui/ImageFrame";

export const metadata = pageMeta("successStories", "/success-stories", pageHeroes.successStories.image);

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHeader {...pageHeroes.successStories} crumbs={[{ name: "Impact", path: "/impact" }, { name: "Success Stories" }]} />
      <section className="section-pad">
        <div className="container-x space-y-24">
          {v.items.map((s, i) => (
            <article key={s.id} id={s.id} className="grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
              <div data-reveal={i % 2 ? "right" : "left"} className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                <ImageFrame aspect="5 / 4" src={s.image} alt={s.title} sizes="(min-width:1024px) 600px, 90vw" />
                <span className="absolute -bottom-5 left-8 rounded-full bg-brand px-5 py-2 text-sm font-extrabold text-white shadow-lg">{s.program}</span>
              </div>
              <div data-reveal>
                <p className="mb-3 flex items-center gap-2 text-sm font-bold text-ink/60"><MapPin className="h-4 w-4 text-brand" />{s.name}, {s.place}</p>
                <h2 className="font-bold">{s.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink/75">{s.text}</p>
                <p className="mt-6 flex items-center gap-3 rounded-2xl bg-peach px-5 py-4 font-extrabold text-navy"><Trophy className="h-6 w-6 shrink-0 text-brand" />{s.result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad pt-0"><div className="container-x"><div data-reveal="zoom" className="panel panel-navy panel-lg relative text-center"><Quote className="mx-auto mb-4 h-10 w-10 text-gold" /><p className="mx-auto max-w-3xl font-heading text-2xl leading-relaxed sm:text-3xl">&ldquo;{v.quote.text}&rdquo;</p><p className="mt-5 font-bold text-gold">{v.quote.author}</p></div></div></section>
      <CTABanner />
    </>
  );
}
