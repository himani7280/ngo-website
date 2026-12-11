import { newsletterVariant as v } from "@/data/siteData";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

export const NewsletterBand = () => (
  <section className="section-pad pt-0">
    <div className="container-x">
      <div data-reveal="zoom" className="grid items-center gap-8 rounded-xl bg-peach p-8 sm:p-12 lg:grid-cols-2">
        <div className="min-w-0"><h2 className="font-bold text-ink">{v.title}</h2><p className="mt-3 text-lg text-ink/70">{v.text}</p></div>
        <div className="min-w-0 lg:justify-self-end"><NewsletterForm placeholder={v.placeholder} button={v.button} /></div>
      </div>
    </div>
  </section>
);
