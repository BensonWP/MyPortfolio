import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (hash) {
      const id = hash.replace(/^#/, "");
      const scrollToHash = () => {
        const element = document.getElementById(id);
        if (!element) return false;
        element.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
        return true;
      };

      if (scrollToHash()) return;

      let frame = 0;
      let tries = 0;
      const attempt = () => {
        tries += 1;
        if (scrollToHash() || tries >= 8) return;
        frame = requestAnimationFrame(attempt);
      };
      frame = requestAnimationFrame(attempt);

      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
