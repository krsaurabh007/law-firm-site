import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import { insights } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Insights",
  description: `Practical legal notes and articles from ${siteConfig.firmName}, covering corporate, property, and family law topics relevant to Pune.`,
};

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <SectionLabel>Insights</SectionLabel>
      <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-ink md:text-5xl">
        Notes on practice.
      </h1>
      <p className="mt-5 max-w-xl text-slate">
        Short, practical write-ups on topics clients ask about often.
      </p>

      <div className="mt-14 space-y-6">
        {insights.map((post) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="group block border-b border-line pb-6 hover:border-brass"
          >
            <p className="font-mono text-xs text-slate">
              {new Date(post.date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink group-hover:text-brass">
              {post.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
