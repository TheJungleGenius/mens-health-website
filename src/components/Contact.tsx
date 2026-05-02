"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Failed to send");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section id="contact" className="bg-bone py-28 border-t border-ink/5">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
            Enquire
          </p>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            Get in touch.
          </h2>
          <p className="mt-6 text-ink/70 max-w-md">
            Send a brief message — Dr Hoh's team will reply within one business
            day. All enquiries are confidential.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="text-ink/50">Clinic</dt>
              <dd>Suite 2 / 84 Shipsters Rd, Kensington Park SA 5068</dd>
            </div>
            <div>
              <dt className="text-ink/50">Hours</dt>
              <dd>Mon–Fri, by appointment</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <Field name="name" label="Your name" required />
          <Field name="email" type="email" label="Email" required />
          <Field name="phone" label="Phone (optional)" />
          <div>
            <label className="block text-sm text-ink/70 mb-2">Message</label>
            <textarea
              name="message"
              required
              rows={5}
              className="w-full bg-transparent border border-ink/20 rounded-xl px-4 py-3 focus:outline-none focus:border-ink transition resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-ink text-bone py-3 rounded-full hover:bg-accent hover:text-ink transition disabled:opacity-50"
          >
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </button>
          {status === "sent" && (
            <p className="text-sm text-green-700">
              Thank you — your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-700">{error}</p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm text-ink/70 mb-2">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border border-ink/20 rounded-xl px-4 py-3 focus:outline-none focus:border-ink transition"
      />
    </div>
  );
}
