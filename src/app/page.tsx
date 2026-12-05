import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import ScrollStory from "@/components/sections/ScrollStory";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import RouteMap from "@/components/ui/RouteMap";
import { ActiveSectionProvider } from "@/components/motion/ActiveSection";

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to the projects
      </a>
      <ActiveSectionProvider>
        <Nav />
      </ActiveSectionProvider>
      <main>
        <Hero />
        <ScrollStory />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <RouteMap />
    </>
  );
}
