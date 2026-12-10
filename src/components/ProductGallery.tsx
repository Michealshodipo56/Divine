"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import type { Product } from "@/lib/content";
export default function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className="product-photo-gallery">
      <button
        className={`detail-photo ${product.tone}`}
        onClick={() => dialog.current?.showModal()}
        aria-label={`Open full photo of ${product.name}`}
      >
        <Image
          src={product.images[active]}
          alt={
            product.imageAlt + (active ? `, additional view ${active + 1}` : "")
          }
          fill
          priority
          sizes="(max-width: 767px) 92vw, 48vw"
        />
        <span className="photo-expand">
          <Maximize2 size={16} /> View full photo
        </span>
      </button>
      {product.images.length > 1 && (
        <div className="photo-thumbnails" aria-label="Product photographs">
          {product.images.map((image, i) => (
            <button
              key={image}
              aria-label={`View photo ${i + 1} of ${product.images.length}`}
              aria-pressed={active === i}
              className={active === i ? "active" : ""}
              onClick={() => setActive(i)}
            >
              <Image src={image} alt="" width={75} height={90} />
            </button>
          ))}
        </div>
      )}
      <p className="photo-source-note">
        {product.source === "reference"
          ? "Supplied reference · original credit retained"
          : "Photo supplied by Beadivine"}{" "}
        · {product.id}
      </p>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-label={`Full photo of ${product.name}`}
      >
        <button
          className="icon-button dialog-close"
          aria-label="Close photo"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <div className="full-photo">
          <Image
            src={product.images[active]}
            alt={product.imageAlt}
            fill
            sizes="95vw"
          />
        </div>
        <p>
          {product.name} · {product.id}
        </p>
      </dialog>
    </div>
  );
}
