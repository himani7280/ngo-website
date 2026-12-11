import { eventsVariant } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EventCard } from "./EventCard";

export const EventsPreview = () => (
  <section className="section-pad">
    <div className="container-x">
      <SectionHeading badge="Upcoming Events" title="Meet us on the" highlight="ground" description="Runs, health camps and plantation drives where you can pitch in." />
      <div data-stagger="0.12" className="grid-cards-3">{eventsVariant.items.slice(0, 3).map((e) => <EventCard key={e.slug} event={e} />)}</div>
      <div data-reveal className="mt-12 text-center"><Button href="/events" variant="ghost">See all events</Button></div>
    </div>
  </section>
);
