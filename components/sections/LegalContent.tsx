import type { LegalSection } from "@/data/siteData";

export const LegalContent = ({ sections, updated }: { sections: LegalSection[]; updated: string }) => (
  <section className="section-pad">
    <div className="container-x max-w-3xl">
      <p className="mb-10 rounded-2xl bg-peach px-5 py-3 text-sm font-bold text-navy">Last updated: {updated}</p>
      {sections.map((s, i) => (
        <div key={s.title} data-reveal className="mb-9"><h2 className="mb-3 font-bold"><span className="mr-2 text-brand">{i + 1}.</span>{s.title}</h2><p className="text-lg leading-relaxed text-ink/75">{s.text}</p></div>
      ))}
    </div>
  </section>
);
