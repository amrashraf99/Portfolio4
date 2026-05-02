import React from "react";
import { GraduationCap, Award, Globe } from "lucide-react";
import { useLanguage, pick, tr } from "../context/LanguageContext";
import { aboutText, education, certifications } from "../data/mock";
import { ui } from "../i18n/translations";

const About = () => {
  const { lang } = useLanguage();
  const langs = ui.about.languageList[lang];

  return (
    <section id="about" className="section">
      <div className="container-px max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 reveal">
            <span className="eyebrow">{tr(ui.about.eyebrow, lang)}</span>
            <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
              {tr(ui.about.title, lang)}
            </h2>
            <div className="mt-7 space-y-5 text-[var(--ink-soft)] leading-relaxed">
              {aboutText[lang].map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 reveal grid sm:grid-cols-2 gap-5" style={{ transitionDelay: "120ms" }}>
            {/* Education */}
            <div className="sm:col-span-2 bg-[var(--bg-alt)] border border-[var(--line)] rounded-2xl p-6 card-tilt">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap size={18} className="text-[var(--accent-strong)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  {tr(ui.about.education, lang)}
                </span>
              </div>
              {education.map((e, i) => (
                <div key={i} className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="font-display text-xl">{pick(e.degree, lang)}</div>
                    <div className="text-sm text-[var(--muted)] mt-1">{pick(e.school, lang)}</div>
                  </div>
                  <div className="font-mono text-xs text-[var(--ink-soft)] bg-[var(--bg-soft)] px-3 py-1 rounded-full">
                    {pick(e.duration, lang)}
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="sm:col-span-2 bg-[var(--bg-alt)] border border-[var(--line)] rounded-2xl p-6 card-tilt">
              <div className="flex items-center gap-2 mb-4">
                <Award size={18} className="text-[var(--accent-strong)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  {tr(ui.about.certifications, lang)}
                </span>
              </div>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {certifications[lang].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--ink-soft)]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-strong)] shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="sm:col-span-2 bg-[var(--bg-alt)] border border-[var(--line)] rounded-2xl p-6 card-tilt">
              <div className="flex items-center gap-2 mb-4">
                <Globe size={18} className="text-[var(--accent-strong)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  {tr(ui.about.languages, lang)}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {langs.map((l, i) => (
                  <div key={i} className="flex items-baseline gap-2 px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--bg)]">
                    <span className="font-display text-base">{l.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
