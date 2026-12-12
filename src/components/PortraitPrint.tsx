import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type PortraitPrintProps = {
  src: string;
  caption: string;
  location: string;
  note: string;
};

export default function PortraitPrint({
  src,
  caption,
  location,
  note,
}: PortraitPrintProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const mr = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const sr = useSpring(mr, { stiffness: 120, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const section = ref.current?.closest("section");
    if (!section) return;

    const onMove = (event: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      mx.set(nx * 10);
      my.set(ny * 6);
      mr.set(nx * 0.8);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
      mr.set(0);
    };

    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, mx, my, mr]);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 26, rotate: 6 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[22rem] sm:max-w-[24rem] lg:max-w-[26rem]"
    >
      <motion.div style={{ x: sx, y: sy, rotate: sr }}>
        <figure className="print-card">
          <span className="tape-strip" aria-hidden="true" />
          <img
            src={src}
            alt=""
            width={800}
            height={1000}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/5] w-full rounded-[0.85rem] object-cover ring-1 ring-black/10"
          />
          <figcaption className="flex flex-wrap items-baseline justify-end gap-x-2 px-1 pt-2.5 pb-3">
            <span className="font-serif text-xl italic leading-none">
              {caption}
            </span>
            <span className="text-[11px] font-medium tracking-[0.14em] uppercase opacity-70">
              · {location}
            </span>
          </figcaption>
          <span className="absolute bottom-[4.5rem] -left-2 z-10 -rotate-[8deg] rounded-lg border-2 border-[var(--paper)] bg-primary px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase shadow-md sm:-left-6">
            {note}
          </span>
        </figure>
      </motion.div>
    </motion.div>
  );
}
