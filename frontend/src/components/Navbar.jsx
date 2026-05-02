import React, { useEffect, useState } from "react";
import { Menu, X, Languages } from "lucide-react";
import { useLanguage, tr } from "../context/LanguageContext";
import { ui } from "../i18n/translations";

const NAV = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "experience", key: "experience" },
  { id: "projects", key: "projects" },
  { id: "services", key: "services" },
  { id: "contact", key: "contact" },
];

const Navbar = () => {
  const { lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // active section detection
      const offsets = NAV.map((n) => {
        const el = document.getElementById(n.id);
        if (!el) return { id: n.id, top: Infinity };
        const r = el.getBoundingClientRect();
        return { id: n.id, top: Math.abs(r.top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      setActive(offsets[0].id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[backdrop-filter,background,border-color,padding] duration-300 ${
        scrolled
          ? "bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--line)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-px max-w-7xl mx-auto flex items-center justify-between">
        <button onClick={() => go("home")} className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center font-display text-lg group-hover:bg-[var(--accent-strong)] transition-colors">
            A
          </span>
          <span className="font-display text-lg tracking-tight">
            {lang === "ar" ? "عمرو أشرف" : "Amr Ashraf"}
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={`text-sm link-underline transition-colors ${
                active === n.id ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {tr(ui.nav[n.key], lang)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--line)] text-xs font-mono uppercase tracking-widest hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
            aria-label="Toggle language"
          >
            <Languages size={14} />
            {lang === "en" ? "عربي" : "EN"}
          </button>
          <button
            className="lg:hidden p-2 rounded-full border border-[var(--line)] hover:border-[var(--ink)] transition-colors"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container-px max-w-7xl mx-auto pt-4 pb-6 flex flex-col gap-1 border-t border-[var(--line)] mt-3">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={`text-start py-2.5 px-2 rounded-lg text-sm transition-colors ${
                active === n.id
                  ? "text-[var(--ink)] bg-[var(--bg-soft)]"
                  : "text-[var(--muted)] hover:bg-[var(--bg-soft)]"
              }`}
            >
              {tr(ui.nav[n.key], lang)}
            </button>
          ))}
          <button
            onClick={toggleLang}
            className="mt-2 self-start inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--line)] text-xs font-mono uppercase tracking-widest"
          >
            <Languages size={14} />
            {lang === "en" ? "عربي" : "EN"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
