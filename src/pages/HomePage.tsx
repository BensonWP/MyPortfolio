import { useEffect } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import { sharedProfile } from "../content/shared";
import { useLocale } from "../i18n/LocaleProvider";

export default function HomePage() {
  const { copy } = useLocale();

  useEffect(() => {
    document.title = `${sharedProfile.name} | ${copy.metaPortfolio}`;
  }, [copy]);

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
