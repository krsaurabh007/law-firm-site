import SectionLabel from "@/components/SectionLabel";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Achievements & Milestones",
  description: `Milestones and track record of ${siteConfig.firmName}, a law firm based in Pune.`,
};

const milestones = [
  {
    year: "2016",
    title: "Firm founded",
    text: `${siteConfig.founderName} established the firm in Pune, starting with corporate advisory and property matters.`,
  },
  {
    year: "2019",
    title: "Practice expanded",
    text: "Added dedicated family law and civil litigation practice areas in response to client demand.",
  },
  {
    year: "2022",
    title: "Corporate client base grew",
    text: "Began advising a growing base of small and mid-sized businesses on an ongoing retainer basis.",
  },
  {
    year: "2025",
    title: "Present day",
    text: "Continuing to advise individuals and businesses across Pune, with a focus on direct communication and realistic case handling.",
  },
];

const stats = [
  ["10+", "Years combined experience"],
  ["4", "Core practice areas"],
  ["Pune", "Primary jurisdiction"],
  ["1:1", "Client-to-advocate contact"],
];

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <SectionLabel>Achievements & Milestones</SectionLabel>
      <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-ink md:text-5xl">
        Track record.
      </h1>
      <p className="mt-5 max-w-xl text-slate">
        A brief history of the firm and how the practice has grown since founding.
      </p>

      <dl className="mt-14 grid grid-cols-2 gap-8 border-y border-line py-10 sm:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label}>
            <dt className="font-mono text-2xl font-medium text-ink">{value}</dt>
            <dd className="mt-1 text-xs uppercase tracking-wide text-slate">{label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 space-y-10">
        {milestones.map((m) => (
          <div key={m.year} className="grid gap-2 border-l-2 border-brass pl-6 sm:grid-cols-4 sm:gap-6">
            <p className="font-mono text-sm text-brass sm:col-span-1">{m.year}</p>
            <div className="sm:col-span-3">
              <h2 className="font-display text-lg font-semibold text-ink">{m.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">{m.text}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-16 border-t border-line pt-8 text-xs leading-relaxed text-slate">
        Figures above are illustrative and will be updated with the firm's actual case
        history and milestones.
      </p>
    </div>
  );
}
