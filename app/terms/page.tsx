import { PageHeader } from "@/components/ui/PageHeader";
import { LegalContent } from "@/components/sections/LegalContent";
import { legalPages, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("terms", "/terms", pageHeroes.terms.image);

export default function TermsPage() {
  return (<><PageHeader {...pageHeroes.terms} crumbs={[{ name: "Terms & Conditions" }]} /><LegalContent sections={legalPages.terms.sections} updated={legalPages.updated} /></>);
}
