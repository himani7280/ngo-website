import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventCard } from "@/components/sections/EventCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { eventsVariant as v, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("events", "/events", pageHeroes.events.image);

export default function EventsPage() {
  return (
    <>
      <PageHeader {...pageHeroes.events} crumbs={[{ name: "Get Involved" }, { name: "Events" }]} />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={v.page.badge} title={v.page.title} highlight={v.page.highlight} description={v.page.description} />
          <div data-stagger="0.1" className="grid-cards-3">{v.items.map((e) => <EventCard key={e.slug} event={e} />)}</div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
