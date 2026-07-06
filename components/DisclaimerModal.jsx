"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";

const STORAGE_KEY = "disclaimer-agreed";

export default function DisclaimerModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const agreed = sessionStorage.getItem(STORAGE_KEY);
    if (!agreed) setOpen(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const handleAgree = () => {
    sessionStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 px-4 py-10"
    >
      <div className="max-h-full w-full max-w-2xl overflow-y-auto border border-line bg-paper p-8 shadow-xl sm:p-10">
        <h2
          id="disclaimer-title"
          className="font-display text-lg font-semibold tracking-tight text-ink"
        >
          Disclaimer:
        </h2>

        <p className="mt-5 text-sm leading-relaxed text-slate">
          The rules of the Bar Council of India prohibit law firms from
          soliciting work or advertising in any manner. By clicking on
          &lsquo;I Agree&rsquo;, the user acknowledges that:
        </p>

        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate">
          <li>
            The user wishes to gain more information about {siteConfig.firmName},
            its practice areas and its attorneys, for his/her own information
            and use;
          </li>
          <li>
            The information is made available/provided to the user only on
            his/her specific request and any information obtained or material
            downloaded from this website is completely at the user&apos;s
            volition and any transmission, receipt or use of this site is not
            intended to, and will not, create any lawyer-client relationship;
            and
          </li>
          <li>
            None of the information contained on the website is in the nature
            of a legal opinion or otherwise amounts to any legal advice.
          </li>
        </ul>

        <p className="mt-4 text-sm leading-relaxed text-slate">
          {siteConfig.firmName} is not liable for any consequence of any
          action taken by the user relying on material/information provided
          under this website. In cases where the user has any legal issues,
          he/she in all cases must seek independent legal advice.
        </p>

        <button
          type="button"
          onClick={handleAgree}
          className="mt-8 rounded-none border border-brass bg-brass px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-brass-light hover:border-brass-light"
        >
          I Agree
        </button>
      </div>
    </div>
  );
}
