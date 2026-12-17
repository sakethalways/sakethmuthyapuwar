import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Work from "@/components/Work";
import Journey from "@/components/Journey";
import BeyondCode from "@/components/BeyondCode";
import ContentSection from "@/components/ContentSection";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a href="#story" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-marigold focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Story />
        <Work />
        <Journey />
        <BeyondCode />
        <ContentSection />
        <Contact />
      </main>
    </>
  );
}
