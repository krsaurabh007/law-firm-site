"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

const initialStatus = { state: "idle", message: "" };

export default function ContactForm() {
  const [status, setStatus] = useState(initialStatus);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });

    const form = e.target;
    const formData = new FormData(form);
    formData.append("access_key", siteConfig.web3formsAccessKey);
    formData.append("subject", `New enquiry from ${siteConfig.firmName} website`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setStatus({
          state: "success",
          message: "Message sent. We'll get back to you shortly.",
        });
        form.reset();
      } else {
        setStatus({
          state: "error",
          message:
            "Something went wrong sending your message. Please try WhatsApp or email instead.",
        });
      }
    } catch (err) {
      setStatus({
        state: "error",
        message:
          "Something went wrong sending your message. Please try WhatsApp or email instead.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" type="text" required />
        <Field label="Phone number" name="phone" type="tel" required />
      </div>
      <Field label="Email address" name="email" type="email" required />
      <Field label="Subject" name="matter_subject" type="text" placeholder="e.g. Property title verification" />
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full border border-line bg-paper px-4 py-3 text-sm text-ink outline-none focus:border-brass"
          placeholder="Briefly describe your matter..."
        />
      </div>

      {/* Honeypot field for basic spam protection */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <button
        type="submit"
        disabled={status.state === "loading"}
        className="mt-2 inline-flex items-center justify-center border border-ink bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-brass hover:border-brass disabled:opacity-60"
      >
        {status.state === "loading" ? "Sending..." : "Send message"}
      </button>

      {status.state === "success" && (
        <p className="text-sm text-emerald-700">{status.message}</p>
      )}
      {status.state === "error" && (
        <p className="text-sm text-red-700">{status.message}</p>
      )}

      <p className="text-xs text-slate">
        Prefer WhatsApp? You can also reach us directly via the WhatsApp button in the
        corner of this page, or call {siteConfig.phoneDisplay}.
      </p>
    </form>
  );
}

function Field({ label, name, type, required, placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border border-line bg-paper px-4 py-3 text-sm text-ink outline-none focus:border-brass"
      />
    </div>
  );
}
