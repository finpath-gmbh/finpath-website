"use client";

import { Send } from "lucide-react";
import type { FormEvent } from "react";

type Texts = {
  topics: string[];
  note: string;
  recipient: string;
  labels: { name: string; email: string; phone: string; topic: string; message: string };
  messagePlaceholder: string;
  submit: string;
  /** E-mail subject: this text followed by the chosen topic. */
  subjectPrefix: string;
};

const input = "mt-1.5 w-full rounded-2xl border border-brand-purple/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-purple";

/**
 * Contact form. It does not send anything to a server: on submit it opens the visitor's
 * mail program with a prepared message to Finpath. The note below the button says so.
 */
export function ContactForm({ texts }: { texts: Texts }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    const { labels } = texts;
    const body = [
      `${labels.name}: ${field("name")}`,
      `${labels.email}: ${field("email")}`,
      `${labels.phone}: ${field("phone")}`,
      `${labels.topic}: ${field("topic")}`,
      "",
      field("message"),
    ].join("\n");
    const subject = `${texts.subjectPrefix}${field("topic")}`;
    window.location.href = `mailto:${texts.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-4 p-7 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          {texts.labels.name}
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="text-sm font-medium">
          {texts.labels.email}
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="text-sm font-medium">
          {texts.labels.phone}
          <input name="phone" type="tel" autoComplete="tel" className={input} />
        </label>
        <label className="text-sm font-medium">
          {texts.labels.topic}
          <select name="topic" defaultValue={texts.topics[0]} className={input}>
            {texts.topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium">
        {texts.labels.message}
        <textarea name="message" rows={5} placeholder={texts.messagePlaceholder} className={input} />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" /> {texts.submit}
      </button>
      <p className="text-xs text-brand-ink/50">{texts.note}</p>
    </form>
  );
}
