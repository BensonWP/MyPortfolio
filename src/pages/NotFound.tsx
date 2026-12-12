import { useEffect } from "react";
import { Link } from "react-router-dom";
import { profile } from "../lib/data";

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found | ${profile.name}`;
  }, []);

  return (
    <section className="mx-auto w-full max-w-2xl px-5 pb-28 pt-40 text-center sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 font-serif text-4xl italic leading-tight sm:text-5xl">
        This page does not exist.
      </h1>
      <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        The link may be old, or the project may have been renamed. Head back
        home, or browse the work instead.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center rounded-full bg-primary px-7 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
        >
          Back to home
        </Link>
        <Link
          to="/#projects"
          className="inline-flex min-h-12 items-center rounded-full border border-border px-7 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-accent-text"
        >
          Browse projects
        </Link>
      </div>
    </section>
  );
}
