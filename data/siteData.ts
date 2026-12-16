import type { Metadata } from "next";
import siteDataJson from "./siteData.json";

/* =====================================================================
 * Hope Foundation: single typed data layer.
 * All page content lives in siteData.json. Edit the JSON, not the pages.
 * ===================================================================== */

/* ---------- Types ---------- */

export type IconName = string;
export type Socials = { facebook: string; instagram: string; youtube: string; x: string };
export type Cta = { text: string; link: string };
export type NavChild = { name: string; path: string };
export type NavLink = { name: string; path: string; children?: NavChild[] };
export type FooterColumn = { title: string; links: { name: string; path: string }[] };

export type SiteInfo = {
  name: string; tagline: string; url: string; logo: string; logoMark: string; logoLight: string; description: string; keywords: string[];
  phone: string; email: string; address: string; registration: string; foundingYear: number;
  socials: Socials; ogImage: string;
};

export type TopbarData = { announcement: string; announcementLink: Cta };
export type NavbarData = { navLinks: NavLink[]; button: Cta };
export type FooterData = {
  about: string; columns: FooterColumn[];
  legal: { name: string; path: string }[]; copyright: string; taxNote: string;
};

export type HeroSlide = { id: number; image: string; alt: string; badge: string; title: string; highlight: string; text: string };
export type HeroData = { slides: HeroSlide[]; primaryCta: Cta; secondaryCta: Cta; floatingCard: { number: string; label: string } };
export type StatItem = { value: number; suffix: string; label: string; icon?: IconName };
export type Heading = { badge: string; title: string; highlight: string; description?: string };
export type PageHero = { title: string; highlight: string; subtitle: string; image: string };
export type PageKey =
  | "about" | "ourStory" | "missionVision" | "team" | "partners" | "careers" | "programs" | "projects" | "impact"
  | "successStories" | "reports" | "volunteer" | "sponsor" | "events" | "gallery" | "blog" | "media" | "faq"
  | "contact" | "donate" | "thankYou" | "privacy" | "terms";

export type Program = {
  slug: string; title: string; tagline: string; icon: IconName; image: string; hero: string; short: string; paragraphs: string[];
  highlights: { title: string; text: string; icon: IconName }[]; stats: StatItem[]; gallery: string[];
};
export type Project = {
  id: number; title: string; program: string; location: string; image: string; raised: number; goal: number;
  donors: number; daysLeft: number; description: string;
};
export type TeamMember = { id: string; name: string; role: string; bio: string; image: string | null; socials: { linkedin: string; x: string; facebook: string } };
export type Testimonial = { id: number; name: string; role: string; comment: string; rating: number; image: string };
export type EventItem = {
  slug: string; title: string; date: string; displayDate: string; location: string; category: string;
  image: string; summary: string; description: string[]; agenda: string[]; price: string;
};
export type BlogBlock = { type: "paragraph" | "heading" | "quote"; text: string };
export type BlogPost = {
  slug: string; title: string; category: string; date: string; displayDate: string; author: string; readTime: string;
  image: string; excerpt: string; content: BlogBlock[];
};
export type GalleryItem = { src: string; alt: string; category: string; size: "tall" | "wide" | "normal" };
export type FormField = { name: string; label: string; type: string; required: boolean; placeholder?: string; options?: string[] };
export type FormConfig = { title: string; text?: string; submit: string; type: string; fields: FormField[] };
export type TimelineItem = { year: string; title: string; text: string; image: string };
export type Story = { id: string; name: string; place: string; program: string; image: string; title: string; text: string; result: string };
export type FaqGroup = { title: string; items: { q: string; a: string }[] };
export type SeoEntry = { title: string; description: string };
export type LegalSection = { title: string; text: string };

/* ---------- Raw sections ---------- */

const NGO = siteDataJson.NGO;
export const googleFontsHref: string = siteDataJson.googleFontsHref;
export const fontVars = siteDataJson.fontVars as Record<string, string>;
export const fonts = siteDataJson.fonts;
export const sections = NGO.sections;
export const templateComponents = NGO.templateComponents;

/* ---------- Typed variant exports ---------- */

export const site = NGO.site as SiteInfo;
export const topbarVariant = sections.Topbar.variants.NGOTopbar1 as unknown as TopbarData;
export const navbarVariant = sections.Navbar.variants.NGONavbar1 as unknown as NavbarData;
export const footerVariant = sections.Footer.variants.NGOFooter1 as unknown as FooterData;
export const heroVariant = sections.Hero.variants.NGOHomeHero1 as unknown as HeroData;
export const statsVariant = sections.Stats.variants.NGOStats1 as { items: StatItem[] };
export const aboutVariant = sections.About.variants.NGOAbout1;
export const programsHeading = sections.Programs.variants.NGOPrograms1;
export const featuredProjectsVariant = sections.FeaturedProjects.variants.NGOFeaturedProjects1;
export const workProcessVariant = sections.WorkProcess.variants.NGOWorkProcess1;
export const whyChooseUsVariant = sections.WhyChooseUs.variants.NGOWhyChooseUs1;
export const ctaVariant = sections.CTA.variants.NGOCTA1;
export const testimonialsVariant = sections.Testimonials.variants.NGOTestimonials1 as unknown as Heading & { items: Testimonial[] };
export const partnersVariant = sections.Partners.variants.NGOPartners1;
export const newsletterVariant = sections.Newsletter.variants.NGONewsletter1;

export const pageHeroes = sections.PageHeroes.variants.NGOPageHeroes1 as unknown as Record<string, PageHero>;
export const aboutPage = sections.AboutPage.variants.NGOAboutPage1;
export const ourStory = sections.OurStory.variants.NGOOurStory1 as unknown as { badge: string; title: string; highlight: string; intro: string; timeline: TimelineItem[] };
export const missionVision = sections.MissionVision.variants.NGOMissionVision1;
export const teamVariant = sections.Team.variants.NGOTeam1 as unknown as Heading & { sections: { title: string; members: TeamMember[] }[] };
export const programs = sections.ProgramsData.variants.NGOProgramsData1.items as unknown as Program[];
export const programsSidebarCta = sections.ProgramsData.variants.NGOProgramsData1.sidebarCta;
export const projectsVariant = sections.ProjectsData.variants.NGOProjectsData1 as unknown as { items: Project[]; page: Heading };
export const impactPage = sections.ImpactPage.variants.NGOImpact1;
export const successStories = sections.SuccessStories.variants.NGOSuccessStories1 as unknown as { items: Story[]; quote: { text: string; author: string } };
export const reportsPage = sections.ReportsPage.variants.NGOReports1;
export const volunteerPage = sections.VolunteerPage.variants.NGOVolunteer1 as unknown as {
  intro: Heading & { text: string; image: string }; roles: { icon: IconName; title: string; text: string; commitment: string }[]; benefits: string[]; form: FormConfig;
};
export const sponsorPage = sections.SponsorPage.variants.NGOSponsor1;
export const eventsVariant = sections.EventsData.variants.NGOEventsData1 as unknown as { items: EventItem[]; page: Heading };
export const galleryVariant = sections.GalleryData.variants.NGOGallery1 as unknown as { categories: string[]; items: GalleryItem[] };
export const blogVariant = sections.BlogData.variants.NGOBlogData1 as unknown as { categories: string[]; items: BlogPost[]; page: Heading };
export const mediaPage = sections.MediaPage.variants.NGOMedia1;
export const partnersPage = sections.PartnersPage.variants.NGOPartnersPage1;
export const careersPage = sections.CareersPage.variants.NGOCareers1;
export const faqPage = sections.FAQPage.variants.NGOFAQ1 as unknown as Heading & { groups: FaqGroup[]; cta: { title: string; text: string; button: string; link: string } };
export const contactPage = sections.ContactPage.variants.NGOContact1 as unknown as Heading & {
  boxes: { icon: IconName; title: string; value: string; href?: string }[]; image: string; form: FormConfig;
};
export const donatePage = sections.DonatePage.variants.NGODonate1;
export const thankYouVariant = sections.ThankYou.variants.NGOThankYou1 as unknown as {
  titleStart: string; titleHighlight: string; messages: Record<string, string>; buttons: Cta[];
};
export const legalPages = sections.LegalPages.variants.NGOLegal1 as unknown as {
  updated: string; privacy: { sections: LegalSection[] }; terms: { sections: LegalSection[] }; credits: { title: string; text: string };
};
export const seo = sections.SEO.variants.NGOSeo1 as unknown as Record<"home" | PageKey, SeoEntry>;

/* ---------- Helpers ---------- */

export const getProgram = (slug: string): Program | undefined => programs.find((p) => p.slug === slug);
export const getPost = (slug: string): BlogPost | undefined => blogVariant.items.find((p) => p.slug === slug);
export const getEvent = (slug: string): EventItem | undefined => eventsVariant.items.find((e) => e.slug === slug);
export const getMember = (id: string): TeamMember | undefined =>
  teamVariant.sections.flatMap((s) => s.members).find((m) => m.id === id);
export const allMembers = (): TeamMember[] => teamVariant.sections.flatMap((s) => s.members);

export const absoluteUrl = (path = "/"): string => `${site.url}${path === "/" ? "" : path}`;

export const formatUSD = (n: number): string => `$${n.toLocaleString("en-US")}`;

export const phoneHref = `tel:${site.phone.replace(/\s/g, "")}`;
export const emailHref = `mailto:${site.email}`;

export const siteData = {
  site, fonts, fontVars, googleFontsHref, sections, templateComponents,
  topbar: topbarVariant, navbar: navbarVariant, footer: footerVariant, hero: heroVariant, stats: statsVariant, about: aboutVariant,
  programs, projects: projectsVariant.items, team: teamVariant, events: eventsVariant.items, blog: blogVariant.items,
  gallery: galleryVariant, testimonials: testimonialsVariant, seo
};

export type SiteData = typeof siteData;
export default siteData;

/* ---------- Helpers (class names + SEO) ---------- */

/** Join class names, skipping falsy values. */
export const cn = (...c: (string | false | null | undefined)[]): string => c.filter(Boolean).join(" ");

/** Per-page metadata: title, description, canonical, OpenGraph and Twitter cards. */
export const pageMeta = (key: PageKey, path: string, image: string = site.ogImage): Metadata => {
  const s = seo[key];
  return {
    title: s.title, description: s.description, alternates: { canonical: path },
    openGraph: { title: `${s.title} | ${site.name}`, description: s.description, url: absoluteUrl(path), type: "website", images: [{ url: image }] },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: [image] }
  };
};
