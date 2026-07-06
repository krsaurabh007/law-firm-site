import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { practiceAreas, insights } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionLabel>{siteConfig.firmName} — Pune</SectionLabel>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-6xl">
            Clear counsel,
            <br />
            <span className="border-b-4 border-brass">considered outcomes.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate md:text-lg">
            {siteConfig.founderName} advises individuals and businesses across Pune on
            corporate, property, family, and civil matters — with direct communication
            and realistic timelines at every stage.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="border border-ink bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-brass hover:border-brass"
            >
              Schedule a Consultation
            </Link>
            <Link
              href="/practice-areas"
              className="border border-line px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Explore Practice Areas
            </Link>
          </div>

          <dl className="mt-20 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4">
            {[
              { value: "2016", label: "Founded" },
              { count: 4, label: "Practice areas" },
              { value: "Pune", label: "Based & serving" },
              { count: 10, suffix: "+ yrs", label: "Combined experience" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-2xl font-medium text-ink md:text-3xl">
                  {stat.count !== undefined ? (
                    <CountUp to={stat.count} suffix={stat.suffix} />
                  ) : (
                    stat.value
                  )}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wide text-slate">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Practice areas */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel>Practice Areas</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
              Where we advise.
            </h2>
          </div>
          <Link href="/practice-areas" className="text-sm font-medium text-ink hover:text-brass">
            View all practice areas →
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {practiceAreas.map((area, i) => (
            <Reveal key={area.slug} delay={i * 80}>
              <PracticeAreaCard area={area} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="border-y border-line bg-navy text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-5 md:py-24">
          <div className="md:col-span-2">
            <SectionLabel dark>About the Firm</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              Built around one advocate's practice, not a volume model.
            </h2>
          </div>
          <div className="md:col-span-3">
            <p className="text-base leading-relaxed text-paper/80">
              {siteConfig.founderBio}
            </p>
            <p className="mt-4 font-mono text-sm text-brass-light">
              {siteConfig.founderName} — {siteConfig.founderCredentials}
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-paper hover:text-brass-light"
            >
              Read the full profile →
            </Link>
          </div>
        </div>
      </section>

      {/* Insights teaser */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel>Insights</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
              Recent notes.
            </h2>
          </div>
          <Link href="/insights" className="text-sm font-medium text-ink hover:text-brass">
            View all insights →
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {insights.map((post, i) => (
            <Reveal key={post.slug} delay={i * 80}>
              <Link
                href={`/insights/${post.slug}`}
                className="group flex h-full flex-col justify-between border border-line p-7 hover:border-brass"
              >
                <div>
                  <p className="font-mono text-xs text-slate">
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{post.excerpt}</p>
                </div>
                <p className="mt-6 text-sm font-medium text-ink group-hover:text-brass">
                  Read more →
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center md:py-24">
          <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
            Have a matter you'd like to discuss?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-slate">
            Reach out for a consultation — we'll respond with next steps and, where
            possible, a realistic sense of timeline.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block border border-ink bg-ink px-8 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-brass hover:border-brass"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
