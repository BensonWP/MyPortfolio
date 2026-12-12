import { useEffect } from "react";
import { Link } from "react-router-dom";
import { sharedProfile } from "../content/shared";
import { fill } from "../i18n/copy";
import { useLocale } from "../i18n/LocaleProvider";

export default function NotFound() {
  const { copy } = useLocale();

  useEffect(() => {
    document.title = fill(copy.notFound.docTitle, {
      name: sharedProfile.name,
    });
  }, [copy]);

  return (
    <section className="mx-auto w-full max-w-2xl px-5 pb-28 pt-40 text-center sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 font-serif text-4xl italic leading-tight sm:text-5xl">
        {copy.notFound.heading}
      </h1>
      <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        {copy.notFound.body}
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center rounded-full bg-primary px-7 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
        >
          {copy.notFound.backHome}
        </Link>
        <Link
          to="/#projects"
          className="inline-flex min-h-12 items-center rounded-full border border-border px-7 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-accent-text"
        >
          {copy.notFound.browseProjects}
        </Link>
      </div>
    </section>
  );
}
