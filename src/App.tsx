import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import CursorRing from "./components/CursorRing";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";
import { useTheme } from "./hooks/useTheme";
import { LocaleProvider, useLocale } from "./i18n/LocaleProvider";

type ShellProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

function Shell({ theme, onToggleTheme }: ShellProps) {
  const { copy } = useLocale();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        {copy.skipToContent}
      </a>
      <ScrollToTop />
      <CursorRing />
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <LocaleProvider>
      <Shell theme={theme} onToggleTheme={toggle} />
    </LocaleProvider>
  );
}
