import { PageHeader } from "@/components/ui/PageHeader";
import { ProgramsGrid } from "@/components/sections/ProgramsGrid";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { CTABanner } from "@/components/sections/CTABanner";
import { pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("programs", "/programs", pageHeroes.programs.image);

export default function ProgramsPage() {
  return (
    <>
      <PageHeader {...pageHeroes.programs} crumbs={[{ name: "Programs" }]} />
      <ProgramsGrid />
      <WorkProcess />
      <CTABanner />
    </>
  );
}
