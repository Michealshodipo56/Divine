import type { Metadata } from "next";
import Playground from "@/components/Playground";
export const metadata: Metadata = {
  title: "The Design Studio",
  description:
    "Find inspiration in Beadivine’s beadwork, choose a colour story and prepare a personal brief for the maker.",
};
export default function PlaygroundPage() {
  return (
    <main id="main" className="inner-page studio-page">
      <h1 className="sr-only">The Beadivine Design Studio</h1>
      <section className="studio-page-table">
        <Playground />
      </section>
      <section className="studio-guide">
        <p className="eyebrow">FROM A LITTLE IDEA TO YOUR NEXT PIECE</p>
        <div>
          <article>
            <span>01 / FIND A DIRECTION</span>
            <h2>Start with what you love.</h2>
            <p>
              Choose a piece and a colour story. Explore real photographs from
              the gallery and pick a shape or detail that speaks to you.
            </p>
          </article>
          <article>
            <span>02 / ADD YOUR DETAILS</span>
            <h2>Tell your side of the story.</h2>
            <p>
              An outfit, an occasion, a size or a date. Your request carries
              your choices and the exact photograph to the maker.
            </p>
          </article>
          <article>
            <span>03 / MAKE IT TOGETHER</span>
            <h2>Leave room for the craft.</h2>
            <p>
              Send your brief by email or discuss it on WhatsApp. Beadivine will
              advise on colours, materials, fit, price and making time.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
