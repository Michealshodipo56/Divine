"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Check, Copy, X, MessageCircle } from "lucide-react";
import { type Product, siteConfig } from "@/lib/content";
import { productSummary, whatsappLink } from "@/lib/pattern";
import { copyText } from "@/lib/clipboard";
export function ShareSummary({
  summary,
  id = "inquiry-summary",
}: {
  summary: string;
  id?: string;
}) {
  const [status, setStatus] = useState("");
  const link = whatsappLink(siteConfig.whatsapp, summary);
  return (
    <div className="share-summary">
      <label className="field-label" htmlFor={id}>
        Your inquiry summary
      </label>
      <textarea id={id} value={summary} readOnly rows={8} />
      <div className="button-row">
        <button
          className="button primary"
          onClick={async () => {
            setStatus("Copyingâ€¦");
            setStatus(
              (await copyText(summary))
                ? "Copied. Your inquiry is ready to share."
                : "Copy unavailable. Select the summary above and copy it manually.",
            );
          }}
        >
          {status.startsWith("Copied") ? (
            <Check size={16} />
          ) : (
            <Copy size={16} />
          )}{" "}
          Copy inquiry
        </button>
        {link && (
          <a
            className="button outline"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> Ask on WhatsApp
          </a>
        )}
      </div>
      <p className="copy-status" role="status">
        {status}
      </p>
      {link && (
        <p className="fineprint">
          WhatsApp opens a prepared message for you to review and send.
          Availability, pricing and delivery are confirmed with Beadivine.
        </p>
      )}
      {!link && (
        <p className="fineprint">
          The makerâ€™s contact details are being confirmed. Copy and keep your
          inquiry for now. Nothing has been sent or ordered.
        </p>
      )}
    </div>
  );
}
export function InquiryComposer({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1),
    [color, setColor] = useState(""),
    [notes, setNotes] = useState("");
  const emailBrief = [
    `I’d like to ask about ${product.name} (${product.id}).`,
    `Quantity requested: ${quantity}`,
    `Preferred colour: ${color.trim() || "As shown, if possible"}`,
    `Notes: ${notes.trim() || "None"}`,
    `Gallery page: ${siteConfig.url}/products/${product.slug}/`,
  ].join("\n");
  return (
    <div className="inquiry-composer">
      <p className="eyebrow">LETâ€™S START A CONVERSATION</p>
      <h2>Your piece inquiry.</h2>
      <p>
        Ask about <strong>{product.name}</strong>. The maker will need to
        confirm the details before any order.
      </p>
      <div className="form-grid">
        <label>
          Quantity
          <input
            type="number"
            min="1"
            max="99"
            value={quantity}
            onChange={(e) =>
              setQuantity(
                Math.min(99, Math.max(1, Number(e.target.value) || 1)),
              )
            }
          />
        </label>
        <label>
          Preferred colour
          <input
            value={color}
            onChange={(e) => setColor(e.target.value)}
            maxLength={100}
            placeholder="A colour you have in mind"
          />
        </label>
      </div>
      <label>
        Anything else?
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={1000}
          rows={3}
          placeholder="Size, occasion, a detail you loveâ€¦"
        />
      </label>
      <ShareSummary
        summary={productSummary(product, quantity, color, notes)}
        id={`summary-${product.id}`}
      />
      <Link
        className="button outline"
        href={`/contact/?piece=${encodeURIComponent(product.id)}&brief=${encodeURIComponent(emailBrief)}`}
      >
        Send a request by email
      </Link>
    </div>
  );
}
export function InquiryButton({
  product,
  className = "button primary",
}: {
  product: Product;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className={className}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        Request This Piece
      </button>
      <dialog
        ref={dialog}
        className="inquiry-dialog"
        onClose={() => setOpen(false)}
        aria-label={`Inquiry about ${product.name}`}
        onClick={(e) => {
          if (e.target === dialog.current) {
            const r = dialog.current.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              dialog.current.close();
          }
        }}
      >
        <button
          className="dialog-close icon-button"
          aria-label="Close inquiry"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {open && <InquiryComposer product={product} />}
      </dialog>
    </>
  );
}
