import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t-4 border-brass bg-navy text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-xl font-semibold">{siteConfig.firmName}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/70">
              {siteConfig.tagline} Advising individuals and businesses across
              Pimpri-Chinchwad and Pune on cyber, civil, criminal, family, and property
              matters.
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-brass-light">
              Est. {siteConfig.foundingYear}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-paper/50">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-paper/80 hover:text-brass-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-paper/50">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
              {siteConfig.proprietors
                .filter((p) => p.phoneHref)
                .map((p) => (
                  <li key={p.name}>
                    <a href={p.phoneHref} className="hover:text-brass-light">
                      {p.name}: {p.phoneDisplay}
                    </a>
                  </li>
                ))}
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-brass-light break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="pt-1 leading-relaxed">
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2}
                <br />
                {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.postalCode}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.firmName}. All rights reserved.
          </p>
          <p>
            Attorney advertising notice: this website is for informational purposes and
            does not constitute legal advice or create an attorney-client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}
