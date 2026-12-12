import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { sharedProfile } from "../content/shared";
import { useLocale } from "../i18n/LocaleProvider";

export default function Footer() {
  const { copy } = useLocale();
  const scrollToTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };
  return (
    <footer className="border-t border-border-strong bg-surface">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              to="/"
              className="font-serif text-4xl italic leading-none sm:text-5xl"
            >
              {sharedProfile.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              {copy.footer.tagline}
            </p>
          </div>

          <nav aria-label={copy.footer.navLabel} className="flex flex-wrap gap-x-6 gap-y-2">
            {copy.nav.links.map((link) => (
              <Link
                key={link.href}
                to={`/${link.href}`}
                className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            {sharedProfile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {social.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {sharedProfile.name}.{" "}
            {copy.footer.builtWith}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 w-max cursor-pointer items-center gap-1.5 transition-colors hover:text-foreground"
          >
            {copy.footer.backToTop}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
