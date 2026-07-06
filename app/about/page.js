import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "About the Firm",
  description: `Learn about ${siteConfig.founderName} and the practice areas covered by ${siteConfig.firmName} in Pune.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <SectionLabel>About the Firm</SectionLabel>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink md:text-5xl">
        {siteConfig.firmName}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
        {siteConfig.tagline} Founded in {siteConfig.foundingYear} and based in Pune, the
        firm advises individuals and businesses on corporate, property, family, and
        civil matters.
      </p>

      <div className="mt-16 grid gap-10 border-t border-line pt-16 md:grid-cols-3">
        <div className="md:col-span-1">
          <p className="font-mono text-xs uppercase tracking-wider text-brass">
            The Founder
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
            {siteConfig.founderName}
          </h2>
          <p className="mt-2 text-sm text-slate">{siteConfig.founderCredentials}</p>
          <p className="mt-1 text-sm text-slate">{siteConfig.enrolledWith}</p>
        </div>
        <div className="md:col-span-2">
          <p className="leading-relaxed text-ink/90">{siteConfig.founderBio}</p>
          <p className="mt-4 leading-relaxed text-ink/90">
            The firm's approach favours direct client communication, realistic
            timelines, and plain-language explanations over legal jargon — whether
            the matter is a straightforward contract review or a multi-year property
            dispute.
          </p>
        </div>
      </div>

      <div className="mt-16 border-t border-line pt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">How we work</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {[
            {
              label: "Direct access",
              text: "You deal with the advocate handling your matter, not a rotating point of contact.",
            },
            {
              label: "Realistic timelines",
              text: "You're told what to expect and when — including the parts that will take time.",
            },
            {
              label: "Plain language",
              text: "Every document and decision is explained in terms you can act on, not just sign.",
            },
          ].map((item) => (
            <div key={item.label}>
              <p className="section-mark font-mono text-xs uppercase tracking-wider text-slate">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/90">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 border-t border-line pt-10">
        <Link
          href="/contact"
          className="inline-block border border-ink bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-brass hover:border-brass"
        >
          Schedule a Consultation
        </Link>
      </div>
    </div>
  );
}
