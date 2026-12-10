"use client";
import { useState } from "react";
import { ShareSummary } from "./Inquiry";
export default function ContactForm() {
  const [name, setName] = useState(""),
    [topic, setTopic] = useState("A custom creation"),
    [message, setMessage] = useState(""),
    [ready, setReady] = useState(false);
  const summary = `Hello Beadivine,\n${name.trim() ? `My name is ${name.trim()}.\n` : ""}I would like to discuss: ${topic}\n${message.trim()}\nPlease let me know what is possible and the next steps.`;
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        setReady(true);
      }}
    >
      <p className="eyebrow">A NOTE TO THE MAKER</p>
      <h2>Tell us your little idea.</h2>
      <label>
        Your name (optional)
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          autoComplete="name"
          placeholder="What should we call you?"
        />
      </label>
      <label>
        What’s on your mind?
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>A custom creation</option>
          <option>A piece in the showroom</option>
          <option>Materials and sizing</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        Your idea
        <textarea
          required
          minLength={5}
          maxLength={1500}
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setReady(false);
          }}
          placeholder="A colour, a special occasion, something you’ve imagined…"
        />
      </label>
      <button type="submit" className="button primary">
        Prepare my inquiry <span className="tiny-bead" />
      </button>
      <p className="fineprint">
        This prepares a message on your device. It does not send a message or
        place an order.
      </p>
      {ready && (
        <div className="contact-summary">
          <ShareSummary summary={summary} id="contact-summary" />
        </div>
      )}
    </form>
  );
}
