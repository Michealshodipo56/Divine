import Image from "next/image";
import { type Product } from "@/lib/content";
import { StrandArt } from "./BeadArt";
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
      className={`product-visual ${product.tone} ${product.source === "concept" ? "concept-visual" : ""} ${className}`}
    >
      {product.image ? (
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 700px) 92vw, (max-width: 1200px) 45vw, 38vw"
          priority={priority}
          className={product.slug === "emerald-loop" ? "cutout" : ""}
        />
      ) : (
        <StrandArt
          type={product.visual}
          id={`visual-${product.id}-${className.replace(/\W/g, "")}`}
        />
      )}
      <span className="asset-label">
        {product.source === "concept" ? "EDITORIAL CONCEPT" : "REFERENCE PIECE"}
      </span>
    </div>
  );
}
