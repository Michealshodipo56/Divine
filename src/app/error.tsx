"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="not-found inner-page">
      <p className="eyebrow">A LITTLE TANGLE</p>
      <h1>
        Let’s try
        <br />
        <em>that again.</em>
      </h1>
      <p>Something interrupted the thread.</p>
      <button className="button primary" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
