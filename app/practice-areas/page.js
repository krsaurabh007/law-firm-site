import SectionLabel from "@/components/SectionLabel";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import { practiceAreas } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Practice Areas",
  description: `Cyber, civil, criminal, family, property, and documentation law services offered by ${siteConfig.firmName} in Pimpri-Chinchwad and Pune.`,
};

export default function PracticeAreasPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionLabel>Practice Areas</SectionLabel>
      <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-ink md:text-5xl">
        Where we advise.
      </h1>
      <p className="mt-5 max-w-xl text-slate">
        {practiceAreas.length} core areas of practice, each handled with the same direct,
        plain-language approach.
      </p>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {practiceAreas.map((area, i) => (
          <PracticeAreaCard key={area.slug} area={area} index={i} />
        ))}
      </div>
    </div>
  );
}
