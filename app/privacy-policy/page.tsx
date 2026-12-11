import { PageHeader } from "@/components/ui/PageHeader";
import { LegalContent } from "@/components/sections/LegalContent";
import { legalPages, pageHeroes, pageMeta } from "@/data/siteData";

export const metadata = pageMeta("privacy", "/privacy-policy", pageHeroes.privacy.image);

export default function PrivacyPage() {
  return (<><PageHeader {...pageHeroes.privacy} crumbs={[{ name: "Privacy Policy" }]} /><LegalContent sections={legalPages.privacy.sections} updated={legalPages.updated} /></>);
}
