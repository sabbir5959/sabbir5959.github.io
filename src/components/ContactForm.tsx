"use client";

import { useState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { CONTACT_ENDPOINT, profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "error";

const FIELD =
  "w-full rounded-lg border border-line-strong bg-bg-soft px-3.5 py-2.5 text-[14px] text-text " +
  "placeholder:text-faint/80 transition-colors focus:border-accent/60 focus:outline-none " +
  "focus:ring-2 focus:ring-accent/20";

const LABEL = "mb-2 block text-[13.5px] font-medium text-text";

/**
 * Contact form.
 *
 * The site is a static export, so there is no server of our own to post to.
 * Set CONTACT_ENDPOINT (Formspree, Web3Forms, any endpoint that takes a JSON
 * POST) and the form submits in place. Leave it empty and the form composes
 * the message into the visitor's own mail client instead -- which always
 * works, costs nothing, and never silently drops a message.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const set = (key: keyof typeof form) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const mailtoHref = () => {
    const subject = form.subject || `Portfolio enquiry from ${form.name}`;
    const body = `${form.message}\n\n--\n${form.name}\n${form.email}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!CONTACT_ENDPOINT) {
      window.location.href = mailtoHref();
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="cf-name">
            Your name <span className="text-accent">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            className={FIELD}
            placeholder="Your name"
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="cf-email">
            Email address <span className="text-accent">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            className={FIELD}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div>
        <label className={LABEL} htmlFor="cf-subject">
          Subject
        </label>
        <input
          id="cf-subject"
          name="subject"
          value={form.subject}
          onChange={set("subject")}
          className={FIELD}
          placeholder="SOC analyst role / detection engineering"
        />
      </div>

      <div>
        <label className={LABEL} htmlFor="cf-message">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={set("message")}
          className={`${FIELD} resize-y`}
          placeholder="A line or two about the role or the project."
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p
          aria-live="polite"
          className={`max-w-xs text-[12.5px] ${
            status === "error" ? "text-critical" : "text-faint"
          }`}
        >
          {status === "sent" && !CONTACT_ENDPOINT
            ? "Your mail app should have opened with the message ready to send."
            : status === "sent"
              ? "Message sent -- thanks, I'll reply soon."
              : status === "error"
                ? "That did not go through. Please email me directly instead."
                : CONTACT_ENDPOINT
                  ? "I usually reply within a day."
                  : "This opens your mail app with the message filled in."}
        </p>

        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
        >
          {sending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : status === "sent" ? (
            <Check className="h-4 w-4" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          {sending ? "Sending" : status === "sent" ? "Done" : "Send message"}
        </button>
      </div>
    </form>
  );
}
