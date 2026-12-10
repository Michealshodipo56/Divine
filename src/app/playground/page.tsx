import type { Metadata } from "next";
import Playground from "@/components/Playground";
export const metadata: Metadata = {
  title: "The Bead Playground",
  description:
    "A digital beading table. Design a necklace, bracelet or waist bead strand and create a custom inquiry.",
};
export default function PlaygroundPage() {
  return (
    <main id="main" className="inner-page playground-page">
      <header className="page-intro">
        <p className="eyebrow">A SPACE FOR YOUR IMAGINATION</p>
        <h1>
          Follow your
          <br />
          <em>own thread.</em>
        </h1>
        <p>No perfect pattern. Just your pattern.</p>
      </header>
      <section className="playground-page-table">
        <Playground />
      </section>
      <section className="playground-guide">
        <p className="eyebrow">A FEW LITTLE POINTERS</p>
        <div>
          <article>
            <h2>Make it personal.</h2>
            <p>
              Choose your piece, pick colours and try a rhythm. Select a bead to
              recolour it. Add, remove or move it using the buttons.
            </p>
          </article>
          <article>
            <h2>Try something new.</h2>
            <p>
              Alternate colours, build blocks or repeat pairs. Choose pattern
              colours in the order you want them to appear. Undo is always
              there.
            </p>
          </article>
          <article>
            <h2>Keep the idea.</h2>
            <p>
              Share your design to prepare a copyable proposal. Actual bead
              counts, sizing, materials and making options need the maker’s
              confirmation.
            </p>
          </article>
        </div>
        <p className="fineprint">
          Keyboard: Tab to the preview, use left/right arrows to select a bead,
          then Tab to the colour and arrangement controls. Designs stay in this
          session; copy the summary to keep your idea.
        </p>
      </section>
    </main>
  );
}
