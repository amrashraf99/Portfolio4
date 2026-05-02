import React from "react";
import {
  Calculator,
  FileSpreadsheet,
  TrendingUp,
  LayoutDashboard,
  Code2,
  GraduationCap,
} from "lucide-react";
import { useLanguage, pick, tr } from "../context/LanguageContext";
import { services } from "../data/mock";
import { ui } from "../i18n/translations";

const iconMap = {
  calculator: Calculator,
  fileSpreadsheet: FileSpreadsheet,
  trendingUp: TrendingUp,
  layoutDashboard: LayoutDashboard,
  code2: Code2,
  graduationCap: GraduationCap,
};

const Services = () => {
  const { lang } = useLanguage();

  return (
    <section id="services" className="section">
      <div className="container-px max-w-7xl mx-auto">
        <div className="max-w-3xl reveal">
          <span className="eyebrow">{tr(ui.services.eyebrow, lang)}</span>
          <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
            {tr(ui.services.title, lang)}
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-3xl overflow-hidden">
          {services.map((s, i) => {
            const Icon = iconMap[s.iconKey] ?? Calculator;
            return (
              <div
                key={s.id}
                className="bg-[var(--bg-alt)] p-7 group hover:bg-[var(--bg-soft)] transition-colors duration-300 reveal"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-2xl bg-[var(--bg-soft)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)] flex items-center justify-center text-[var(--ink)] transition-colors duration-300">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                    0{i + 1} / {services.length}
                  </span>
                </div>
                <h3 className="font-display text-xl mt-6">{pick(s.title, lang)}</h3>
                <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">{pick(s.description, lang)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
