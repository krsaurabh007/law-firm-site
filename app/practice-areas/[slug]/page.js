import Link from "next/link";
import { notFound } from "next/navigation";
import SectionLabel from "@/components/SectionLabel";
import { practiceAreas } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const area = practiceAreas.find((a) => a.slug === slug);
  if (!area) return {};
  return {
    title: area.title,
    description: area.metaDescription,
    keywords: area.keywords,
  };
}

export default async function PracticeAreaDetail({ params }) {
  const { slug } = await params;
  const area = practiceAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  const index = practiceAreas.findIndex((a) => a.slug === slug);

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <SectionLabel>Practice Area § {String(index + 1).padStart(2, "0")}</SectionLabel>
      <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-ink md:text-5xl">
        {area.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
        {area.heroLine}
      </p>

      <div className="mt-14 grid gap-12 border-t border-line pt-14 md:grid-cols-3">
        <div className="space-y-5 md:col-span-2">
          {area.body.map((para, i) => (
            <p key={i} className="leading-relaxed text-ink/90">
              {para}
            </p>
          ))}
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-brass">
            What this covers
          </p>
          <ul className="mt-4 space-y-3">
            {area.services.map((service) => (
              <li key={service} className="border-l-2 border-line pl-4 text-sm text-ink/90">
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-line pt-10">
        <Link
          href="/contact"
          className="border border-ink bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-brass hover:border-brass"
        >
          Discuss this with {siteConfig.founderName.split(" ")[1] || "us"}
        </Link>
        <Link href="/practice-areas" className="text-sm font-medium text-ink hover:text-brass">
          ← All practice areas
        </Link>
      </div>
    </div>
  );
}
