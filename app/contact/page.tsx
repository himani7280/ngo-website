import { PageHeader } from "@/components/ui/PageHeader";
import { LeadForm } from "@/components/ui/LeadForm";
import { SocialLinks } from "@/components/ui/Social";
import { contactPage as v, pageHeroes, site, pageMeta } from "@/data/siteData";
import { FeatureCard } from "@/components/ui/Card";

export const metadata = pageMeta("contact", "/contact", pageHeroes.contact.image);

export default function ContactPage() {
  return (
    <>
      <PageHeader {...pageHeroes.contact} crumbs={[{ name: "Contact" }]} />
      <section className="section-pad pb-0">
        <div className="container-x">
          <div data-stagger="0.1" className="grid-cards-3">
            {v.boxes.map((b) => <FeatureCard key={b.title} href={b.href} icon={b.icon} title={b.title} text={b.value} />)}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div data-reveal="left" className="panel panel-white panel-lg">
            <h2 className="font-bold">{v.form.title}</h2><p className="mb-8 mt-2 text-ink/70">{v.description}</p>
            <LeadForm config={v.form} />
          </div>
          <div data-reveal="right" className="flex flex-col gap-6">
            <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-xl shadow-card">
              <iframe title={`${site.name} office location map`} src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&z=15&output=embed`} loading="lazy" className="absolute inset-0 h-full w-full border-0 grayscale" referrerPolicy="no-referrer-when-downgrade" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy/45 mix-blend-color" />
            </div>
            <div className="panel panel-navy"><p className="mb-4 font-bold">Follow our work</p><SocialLinks itemClass="bg-white/10 text-white" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
