import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { sharedProfile } from "../content/shared";
import { useLocale } from "../i18n/LocaleProvider";
import LanguageToggle from "../i18n/LanguageToggle";
import ThemeToggle from "./ThemeToggle";

type Props = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

export default function Navbar({ theme, onToggleTheme }: Props) {
  const { copy } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const solid = scrolled || menuOpen || pathname !== "/";

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const panel = mobileMenuRef.current;
    const focusableItems = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled])',
            ),
          )
        : [];

    focusableItems()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusableItems();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "glass py-3 shadow-[0_1px_0_0_var(--border)]"
          : "py-5"
      }`}
    >
      <nav
        aria-label={copy.nav.ariaLabel}
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          to="/"
          className="inline-flex min-h-11 items-center font-serif text-2xl italic tracking-tight"
          aria-label={`${sharedProfile.name}, ${copy.nav.backToHome}`}
        >
          <span className="not-italic font-sans font-extrabold">
            {sharedProfile.initials.charAt(0)}
          </span>
          <span className="text-primary">.</span>
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          <ul className="mr-3 flex items-center gap-7">
            {copy.nav.links.map((link) => (
              <li key={link.href}>
                <Link
                  to={`/${link.href}`}
                  className="link-underline inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <LanguageToggle />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <LanguageToggle />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="grid h-11 w-11 place-items-center rounded-full text-foreground"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="border-t border-border bg-surface px-5 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {copy.nav.links.map((link) => (
              <li key={link.href}>
                <Link
                  to={`/${link.href}`}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-border/60 py-4 text-base font-medium text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
          >
            {copy.nav.cta}
          </Link>
        </div>
      )}
    </header>
  );
}
