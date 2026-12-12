import { Moon, Sun } from "lucide-react";
import { useLocale } from "../i18n/LocaleProvider";

type Props = {
  theme: "light" | "dark";
  onToggle: () => void;
};

export default function ThemeToggle({ theme, onToggle }: Props) {
  const { copy } = useLocale();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={theme === "dark" ? copy.theme.toLight : copy.theme.toDark}
      className="grid h-11 w-11 place-items-center rounded-full border border-border-strong text-muted-foreground transition-colors hover:text-foreground"
    >
      {theme === "dark" ? (
        <Sun className="h-4.5 w-4.5" aria-hidden="true" />
      ) : (
        <Moon className="h-4.5 w-4.5" aria-hidden="true" />
      )}
    </button>
  );
}
