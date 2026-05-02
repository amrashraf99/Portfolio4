import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage, pick, tr } from "../context/LanguageContext";
import { projects } from "../data/mock";
import { ui } from "../i18n/translations";

const FILTERS = ["all", "accounting", "design", "frontend"];

const Projects = () => {
  const { lang } = useLanguage();
  const [active, setActive] = useState("all");

  const filtered = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section id="projects" className="section bg-[var(--bg-alt)] border-y border-[var(--line)]">
      <div className="container-px max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 reveal">
          <div className="max-w-2xl">
            <span className="eyebrow">{tr(ui.projects.eyebrow, lang)}</span>
            <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
              {tr(ui.projects.title, lang)}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  active === f
                    ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                    : "bg-transparent text-[var(--ink-soft)] border-[var(--line)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                {tr(ui.projects.filters[f], lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <article
              key={p.id}
              className="group bg-[var(--bg)] border border-[var(--line)] rounded-2xl overflow-hidden card-tilt reveal"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-[var(--bg-soft)]">
                <img
                  src={p.image}
                  alt={pick(p.title, lang)}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 ltr:left-3 rtl:right-3 px-2.5 py-1 rounded-full bg-[var(--bg)]/90 backdrop-blur border border-[var(--line)] font-mono text-[10px] uppercase tracking-widest text-[var(--ink-soft)]">
                  {tr(ui.projects.filters[p.category], lang)}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg leading-snug">{pick(p.title, lang)}</h3>
                  <span className="shrink-0 w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--ink-soft)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)] group-hover:border-[var(--ink)] transition-colors">
                    <ArrowUpRight size={14} className="rtl:rotate-90" />
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{pick(p.summary, lang)}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tools.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-full bg-[var(--bg-soft)] text-[var(--ink-soft)] font-mono text-[10px] uppercase tracking-widest"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
