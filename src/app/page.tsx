import BusinessIntro from "@/components/BusinessIntro";
import Hero from "@/components/Hero";
import StoryThread from "@/components/StoryThread";
import CreationRail from "@/components/CreationRail";
import Playground from "@/components/Playground";
import CraftStory from "@/components/CraftStory";
import {
  CollectionsEdit,
  Intention,
  FinalInvitation,
} from "@/components/HomeSections";
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <BusinessIntro />
      <StoryThread />
      <CreationRail />
      <section className="playground-section section-space">
        <Playground compact />
      </section>
      <CraftStory />
      <CollectionsEdit />
      <Intention />
      <FinalInvitation />
    </main>
  );
}
