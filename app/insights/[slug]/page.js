import Link from "next/link";
import { notFound } from "next/navigation";
import SectionLabel from "@/components/SectionLabel";
import { insights } from "@/lib/data";

export function generateStaticParams() {
  return insights.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    keywords: post.keywords,
  };
}

export default async function InsightDetail({ params }) {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <SectionLabel>Insights</SectionLabel>
      <p className="mt-3 font-mono text-xs text-slate">
        {new Date(post.date).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
        {post.title}
      </h1>

      <div className="mt-10 space-y-5 border-t border-line pt-10">
        {post.body.map((para, i) => (
          <p key={i} className="leading-relaxed text-ink/90">
            {para}
          </p>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-line pt-8">
        <Link
          href="/contact"
          className="border border-ink bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-brass hover:border-brass"
        >
          Discuss a similar matter
        </Link>
        <Link href="/insights" className="text-sm font-medium text-ink hover:text-brass">
          ← All insights
        </Link>
      </div>

      <p className="mt-10 text-xs leading-relaxed text-slate">
        This article is provided for general informational purposes and does not
        constitute legal advice. Consult an advocate about the specifics of your
        situation.
      </p>
    </article>
  );
}
