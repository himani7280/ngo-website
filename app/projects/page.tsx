import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { projectsVariant as v, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("projects", "/projects", pageHeroes.projects.image);

export default function ProjectsPage() {
  return (
    <>
      <PageHeader {...pageHeroes.projects} crumbs={[{ name: "Projects" }]} />
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading badge={v.page.badge} title={v.page.title} highlight={v.page.highlight} description={v.page.description} />
          <div data-stagger="0.1" className="grid-cards-3">{v.items.map((p) => <ProjectCard key={p.id} project={p} button="Donate to this project" />)}</div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
