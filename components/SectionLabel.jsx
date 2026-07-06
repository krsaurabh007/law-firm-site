export default function SectionLabel({ children, dark = false }) {
  return (
    <p
      className={`section-mark font-mono text-xs uppercase tracking-[0.2em] ${
        dark ? "text-paper/60" : "text-slate"
      }`}
    >
      {children}
    </p>
  );
}
