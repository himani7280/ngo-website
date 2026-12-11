import { featuredProjectsVariant as v, projectsVariant } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "./ProjectCard";

export const FeaturedProjects = () => (
  <section className="section-pad">
    <div className="container-x">
      <SectionHeading badge={v.badge} title={v.title} highlight={v.highlight} description={v.description} />
      <div data-stagger="0.12" className="grid-cards-3">
        {projectsVariant.items.slice(0, 3).map((p) => <ProjectCard key={p.id} project={p} button={v.button} />)}
      </div>
      <div data-reveal className="mt-12 text-center"><Button href={v.viewAll.link} variant="ghost">{v.viewAll.text}</Button></div>
    </div>
  </section>
);
