import Link from "next/link";

export default function PracticeAreaCard({ area, index }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <Link
      href={`/practice-areas/${area.slug}`}
      className="group flex h-full flex-col justify-between border border-line bg-paper p-7 transition-colors hover:border-brass"
    >
      <div>
        <p className="font-mono text-xs text-brass">§ {num}</p>
        <h3 className="mt-3 font-display text-xl font-semibold text-ink">
          {area.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate">
          {area.shortDescription}
        </p>
      </div>
      <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink group-hover:text-brass">
        Learn more
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </p>
    </Link>
  );
}
