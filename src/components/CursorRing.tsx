import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], summary";

export default function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      const ring = ringRef.current;
      if (!ring) return;
      ring.style.transform = `translate3d(${event.clientX - 16}px, ${
        event.clientY - 16
      }px, 0)`;
      const target = event.target as Element | null;
      const hovering = Boolean(target?.closest(INTERACTIVE));
      const onPrimary = Boolean(
        target?.closest('[data-tone="on-primary"]'),
      );
      ring.style.borderColor = onPrimary
        ? "#ffffff"
        : "var(--accent-text)";
      ring.style.opacity = hovering ? "1" : "0";
    };

    const hide = () => {
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] h-8 w-8 rounded-full border border-[var(--accent-text)] opacity-0 transition-opacity duration-[140ms]"
    />
  );
}
