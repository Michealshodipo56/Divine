import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="not-found inner-page">
      <p className="eyebrow">A LITTLE LOOSE THREAD</p>
      <h1>
        This piece
        <br />
        <em>isn’t here.</em>
      </h1>
      <p>Let’s find a different possibility.</p>
      <Link className="button primary" href="/collections/">
        Explore the collections <span className="tiny-bead" />
      </Link>
    </main>
  );
}
