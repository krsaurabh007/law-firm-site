import SectionLabel from "@/components/SectionLabel";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.firmName} in Pimpri-Chinchwad to schedule a consultation.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionLabel>Contact</SectionLabel>
      <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-ink md:text-5xl">
        Schedule a consultation.
      </h1>
      <p className="mt-5 max-w-xl text-slate">
        Send a message with a brief description of your matter, and we'll respond
        with next steps.
      </p>

      <div className="mt-14 grid gap-14 border-t border-line pt-14 md:grid-cols-5">
        <div className="md:col-span-3">
          <ContactForm />
        </div>

        <div className="space-y-8 md:col-span-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-brass">Office</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/90">
              {siteConfig.address.line1}
              <br />
              {siteConfig.address.line2}
              <br />
              {siteConfig.address.city}, {siteConfig.address.state}{" "}
              {siteConfig.address.postalCode}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-brass">Phone</p>
            <div className="mt-2 space-y-1">
              {siteConfig.proprietors
                .filter((p) => p.phoneHref)
                .map((p) => (
                  <a
                    key={p.name}
                    href={p.phoneHref}
                    className="block text-sm text-ink/90 hover:text-brass"
                  >
                    {p.name} — {p.phoneDisplay}
                  </a>
                ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-brass">Email</p>
            <a href={`mailto:${siteConfig.email}`} className="mt-2 block text-sm text-ink/90 hover:text-brass break-all">
              {siteConfig.email}
            </a>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-brass">Hours</p>
            <p className="mt-2 text-sm text-ink/90">{siteConfig.officeHours}</p>
          </div>

          <div className="overflow-hidden border border-line">
            <iframe
              title="Office location map"
              src={siteConfig.mapEmbedSrc}
              width="100%"
              height="220"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
