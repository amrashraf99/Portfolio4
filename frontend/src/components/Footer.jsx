import React from "react";
import { Mail, Phone, Linkedin, ArrowUp, MessageCircle } from "lucide-react";
import { useLanguage, tr } from "../context/LanguageContext";
import { profile } from "../data/mock";
import { ui } from "../i18n/translations";

const Footer = () => {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[var(--ink)] text-[var(--bg)] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] paper-grain pointer-events-none" />
      <div className="container-px max-w-7xl mx-auto py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center font-display text-xl">
                A
              </span>
              <div>
                <div className="font-display text-xl">{lang === "ar" ? "عمرو أشرف" : "Amr Ashraf"}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--bg)]/60">
                  {lang === "ar" ? "محاسب · مصمم · مطور" : "Accountant · Designer · Builder"}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-[var(--bg)]/70 leading-relaxed text-sm">
              {lang === "ar"
                ? "أبني حسابات نظيفة وواجهات أنظف — من جدة."
                : "Building tidy books and even tidier interfaces — from Jeddah, Saudi Arabia."}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--bg)]/50 mb-4">
              {lang === "ar" ? "تصفح" : "Navigate"}
            </div>
            <ul className="space-y-2 text-sm">
              {["about", "skills", "projects", "services", "contact"].map((k) => (
                <li key={k}>
                  <a
                    href={`#${k}`}
                    className="text-[var(--bg)]/80 hover:text-[var(--bg)] link-underline"
                  >
                    {tr(ui.nav[k], lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--bg)]/50 mb-4">
              {lang === "ar" ? "تواصل" : "Contact"}
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-[var(--bg)]/80 hover:text-[var(--bg)] link-underline">
                  <Mail size={14} /> {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-[var(--bg)]/80 hover:text-[var(--bg)] link-underline">
                  <Phone size={14} /> {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--bg)]/80 hover:text-[var(--bg)] link-underline"
                >
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--bg)]/80 hover:text-[var(--bg)] link-underline"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--bg)]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--bg)]/55 font-mono uppercase tracking-widest">
            © {year} · {lang === "ar" ? "عمرو أشرف" : "Amr Ashraf"} · {tr(ui.footer.rights, lang)}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--bg)]/55 font-mono">{tr(ui.footer.builtWith, lang)}</span>
            <button
              onClick={top}
              className="w-10 h-10 rounded-full border border-[var(--bg)]/20 flex items-center justify-center hover:bg-[var(--bg)] hover:text-[var(--ink)] transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
