import gsap from "gsap";

// One owner for timeline properties; both OS and visitor preferences tear down
// their ScrollTriggers rather than merely hiding the resulting animation.
export function motionMedia() {
  const media = gsap.matchMedia();
  const scenes: { query: string; setup: () => void | (() => void) }[] = [];
  const allowed = () => document.documentElement.dataset.motion !== "reduced";
  const rebuild = () => {
    media.revert();
    if (allowed())
      scenes.forEach(({ query, setup }) => media.add(query, setup));
  };
  document.addEventListener("beadivine-motion-change", rebuild);
  return {
    add(query: string, setup: () => void | (() => void)) {
      scenes.push({ query, setup });
      if (allowed()) media.add(query, setup);
    },
    revert() {
      document.removeEventListener("beadivine-motion-change", rebuild);
      media.revert();
    },
  };
}
