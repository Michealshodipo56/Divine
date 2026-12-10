"use client";
import { useSyncExternalStore } from "react";
function subscribe(update: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("beadivine-motion-change", update);
  media.addEventListener("change", update);
  return () => {
    document.removeEventListener("beadivine-motion-change", update);
    media.removeEventListener("change", update);
  };
}
function snapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "system"
    : document.documentElement.dataset.motion === "reduced"
      ? "reduced"
      : "full";
}
export default function MotionControl() {
  const mode = useSyncExternalStore(subscribe, snapshot, () => "full");
  if (mode === "system") return <span>Reduced motion · system preference</span>;
  return (
    <button
      className="motion-toggle"
      aria-pressed={mode === "reduced"}
      onClick={() => {
        document.documentElement.dataset.motion =
          mode === "reduced" ? "full" : "reduced";
        document.dispatchEvent(new Event("beadivine-motion-change"));
      }}
    >
      {mode === "reduced" ? "Motion: reduced" : "Reduce motion"}
    </button>
  );
}
