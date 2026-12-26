import Image from "next/image";
import Link from "next/link";
import { productById } from "@/lib/content";

export default function PhotoPlate({ id, className = "" }: { id: string; className?: string }) {
  const product = productById(id);
  return <figure className={`photo-plate ${className}`}>
    <Link href={`/products/${product.slug}/`}>
      <div className="plate-image"><Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 700px) 75vw, 32vw" /></div>
      <figcaption><span>{product.name}</span><span aria-hidden="true">↗</span></figcaption>
    </Link>
  </figure>;
}
