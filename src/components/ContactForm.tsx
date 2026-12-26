"use client";
import { type FormEvent, useState } from "react";
import { contactTopics } from "@/lib/contact";
import { siteConfig } from "@/lib/content";

export default function ContactForm({
  available, initialMessage, fromShowroom,
}: { available: boolean; initialMessage: string; fromShowroom: boolean }) {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    if (!available) {
      const fields = new FormData(form);
      const body = [fields.get("message"), "", fields.get("name"), fields.get("email")].filter(Boolean).join("\n");
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(String(fields.get("topic")))}&body=${encodeURIComponent(body)}`;
      return;
    }
    setPending(true);
    setFeedback(null);
    try {
      const response = await fetch("/api/inquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok || result.sent !== true) {
        setFeedback({ text: result.error || "We couldnâ€™t send your request. Please try again.", error: true });
      } else {
        form.reset();
        const message = form.elements.namedItem("message");
        if (message instanceof HTMLTextAreaElement) message.value = "";
        setFeedback({ text: "Your request was sent to Beadivine. The maker can reply to the email address you entered.", error: false });
      }
    } catch {
      setFeedback({ text: "We couldnâ€™t confirm your request was sent. Please try again or contact us on WhatsApp.", error: true });
    } finally {
      setPending(false);
    }
  }

  return (
    <form id="custom-request" className="contact-form" onSubmit={submit} aria-busy={pending}>
      <p className="eyebrow">A NOTE TO THE MAKER</p>
      <h2>Request a custom piece.</h2>
      <label>Your name (optional)
        <input name="name" maxLength={100} autoComplete="name" placeholder="What should we call you?" />
      </label>
      <label>Your email
        <input name="email" required type="email" maxLength={254} autoComplete="email" placeholder="Where can the maker reply?" />
      </label>
      <label>What would you like made?
        <select name="topic" defaultValue={fromShowroom ? "A piece in the showroom" : "Beaded bag"}>
          {contactTopics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label>Tell us more
        <textarea name="message" required minLength={5} maxLength={1500} rows={5}
          defaultValue={initialMessage} placeholder="Describe the piece, colours, size, or occasion you have in mindâ€¦" />
      </label>
      <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" className="button primary" disabled={pending}>
        {pending ? "Sending…" : available ? "Send request" : "Open email draft"} <span className="tiny-bead" />
      </button>
      {!available && <p className="fineprint">Review and send the prepared message in your email app.</p>}
      {feedback && <p role={feedback.error ? "alert" : "status"}>{feedback.text}</p>}
      <p className="fineprint">This is an inquiry, not an order. Beadivine will confirm pricing, availability and timing.</p>
    </form>
  );
}
