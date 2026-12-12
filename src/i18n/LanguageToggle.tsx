import type { Locale } from "../content/types";
import { useLocale } from "./LocaleProvider";

const options: { value: Locale; label: string }[] = [
  { value: "id", label: "ID" },
  { value: "en", label: "EN" },
];

export default function LanguageToggle() {
  const { locale, setLocale, copy } = useLocale();

  return (
    <div
      role="group"
      aria-label={copy.language.label}
      className="flex items-center rounded-full border border-border-strong p-1"
    >
      {options.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(option.value)}
            className={`inline-flex min-h-9 min-w-11 items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors ${
              active
                ? "bg-primary text-white"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
