import { useEffect } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import { profile } from "../lib/data";

export default function HomePage() {
  useEffect(() => {
    document.title = `${profile.name} | Portfolio`;
  }, []);
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
