import Hero from "@/components/Hero";
import About from "@/components/About";
import WhatWeDo from "@/components/Whatwedo";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Intro from "@/components/Intro";
import VisionMission from "@/components/VisionMission";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <About />
      <VisionMission />
      <WhatWeDo />
      <WhyChooseUs />
      <Contact />
    </>
  );
}
