import React from "react";
import { Briefcase, MapPin, ChevronRight } from "lucide-react";
import { useLanguage, pick, tr } from "../context/LanguageContext";
import { experiences } from "../data/mock";
import { ui } from "../i18n/translations";

const Experience = () => {
  const { lang } = useLanguage();

  return (
    <section id="experience" className="section">
      <div className="container-px max-w-7xl mx-auto">
        <div className="max-w-3xl reveal">
          <span className="eyebrow">{tr(ui.experience.eyebrow, lang)}</span>
          <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
            {tr(ui.experience.title, lang)}
          </h2>
        </div>

        <ol className="mt-14 relative">
          {/* vertical line */}
          <span className="absolute top-0 bottom-0 ltr:left-[18px] rtl:right-[18px] w-px bg-[var(--line)]" aria-hidden />

          {experiences.map((e, i) => (
            <li key={e.id} className="relative ltr:pl-14 rtl:pr-14 pb-12 last:pb-0 reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="absolute ltr:left-0 rtl:right-0 top-1.5 w-9 h-9 rounded-full bg-[var(--bg-alt)] border border-[var(--line)] flex items-center justify-center">
                <Briefcase size={14} className="text-[var(--accent-strong)]" />
              </span>

              <div className="bg-[var(--bg-alt)] border border-[var(--line)] rounded-2xl p-6 md:p-7 card-tilt">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display text-xl md:text-2xl">{pick(e.role, lang)}</h3>
                      {e.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--sage)]/10 text-[var(--sage)] font-mono text-[10px] uppercase tracking-widest border border-[var(--sage)]/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] animate-pulse" />
                          {tr(ui.experience.current, lang)}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-[var(--ink-soft)]">{pick(e.company, lang)}</div>
                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
                      <MapPin size={12} /> {pick(e.location, lang)}
                    </div>
                  </div>
                  <div className="font-mono text-xs px-3 py-1.5 rounded-full bg-[var(--bg-soft)] text-[var(--ink-soft)]">
                    {pick(e.duration, lang)}
                  </div>
                </div>

                <ul className="mt-5 grid md:grid-cols-2 gap-x-8 gap-y-2.5">
                  {e.bullets[lang].map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[var(--ink-soft)]">
                      <ChevronRight size={14} className="shrink-0 mt-0.5 text-[var(--accent-strong)] rtl:rotate-180" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
