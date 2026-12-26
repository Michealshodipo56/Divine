import type { Metadata } from "next";
import Link from "next/link";
import PhotoPlate from "@/components/PhotoPlate";
export const metadata: Metadata = { title: "Craft notes" };
export default function Craft() {
  return <main id="main" className="craft-notebook page-width">
    <header><p className="plate-label">Beadivine / Craft notes</p><h1>When a row <em>turns.</em></h1><p>A tie, a belt and a collar offer three ways to read a line of beads. Follow the rows from one edge of each piece to the other.</p></header>
    <section><PhotoPlate id="BD-0042"/><div><p className="plate-label">Tie / BD-0042</p><h2>Across the diagonal</h2><p>On the plum tie, dark and pale rows cross the blade at an angle. At the knot, those stripes change direction.</p></div></section>
    <section><PhotoPlate id="BD-0052"/><div><p className="plate-label">Belt / BD-0052</p><h2>Space inside the pattern</h2><p>The red cloth shows through each diamond. Look along the waist to see how the open shapes repeat between the solid borders.</p></div></section>
    <section><PhotoPlate id="BD-0076"/><div><p className="plate-label">Collar / BD-0076</p><h2>A scalloped edge</h2><p>Small loops gather near the neckline. Wider loops outline the shoulder, giving the collar its scalloped silhouette.</p></div></section>
    <aside className="studio-invite"><p className="plate-label">About Beadivine</p><h2>Handcrafted Elegance</h2><p>Beadivine creates handmade beaded bags, jewellery and accessories, with nationwide delivery. Bring the maker a photograph and the detail that caught your eye.</p><Link className="text-action" href="/playground/">Start a design brief ↗</Link></aside>
  </main>;
}
