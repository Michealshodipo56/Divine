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
    if (pending || !available) return;
    const form = event.currentTarget;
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
        setFeedback({ text: result.error || "We couldn’t send your request. Please try again.", error: true });
      } else {
        form.reset();
        const message = form.elements.namedItem("message");
        if (message instanceof HTMLTextAreaElement) message.value = "";
        setFeedback({ text: "Your request was sent to Beadivine. The maker can reply to the email address you entered.", error: false });
      }
    } catch {
      setFeedback({ text: "We couldn’t confirm your request was sent. Please try again or contact us on WhatsApp.", error: true });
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
          defaultValue={initialMessage} placeholder="Describe the piece, colours, size, or occasion you have in mind…" />
      </label>
      <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      {available ? (
        <button type="submit" className="button primary" disabled={pending}>
          {pending ? "Sending…" : "Send request"} <span className="tiny-bead" />
        </button>
      ) : (
        <p className="fineprint">The form isn’t sending email yet. <a href={`mailto:${siteConfig.email}`}>Email the maker directly</a> or use WhatsApp.</p>
      )}
      {feedback && <p role={feedback.error ? "alert" : "status"}>{feedback.text}</p>}
      <p className="fineprint">This is an inquiry, not an order. Beadivine will confirm pricing, availability and timing.</p>
    </form>
  );
}
