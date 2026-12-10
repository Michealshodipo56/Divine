import Image from "next/image";
import type { Product } from "@/lib/content";
export function ProductVisual({
  product,
  priority = false,
  className = "",
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`product-visual supplied-visual ${product.tone} ${className}`}
    >
      <Image
        src={priority ? product.image : product.thumbnail}
        alt={product.imageAlt}
        fill
        sizes="(max-width: 700px) 92vw, (max-width: 1200px) 45vw, 32vw"
        priority={priority}
      />
      <span className="asset-label">
        {product.source === "reference"
          ? "REFERENCE STUDY"
          : "FROM THE GALLERY"}
      </span>
    </div>
  );
}
