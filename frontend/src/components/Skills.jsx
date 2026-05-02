import React from "react";
import { Calculator, Code2, Palette, Wrench } from "lucide-react";
import { useLanguage, pick, tr } from "../context/LanguageContext";
import { skills } from "../data/mock";
import { ui } from "../i18n/translations";

const groupIcon = {
  accounting: Calculator,
  frontend: Code2,
  design: Palette,
  tools: Wrench,
};

const SkillBar = ({ name, level }) => (
  <div className="py-2.5">
    <div className="flex items-baseline justify-between mb-1.5">
      <span className="text-sm text-[var(--ink-soft)]">{name}</span>
      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">{level}%</span>
    </div>
    <div className="h-[3px] bg-[var(--line)] rounded-full overflow-hidden">
      <div
        className="h-full bg-[var(--ink)] rounded-full transition-[width] duration-1000"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

const Skills = () => {
  const { lang } = useLanguage();
  const groups = Object.keys(skills);

  return (
    <section id="skills" className="section bg-[var(--bg-alt)] border-y border-[var(--line)]">
      <div className="container-px max-w-7xl mx-auto">
        <div className="max-w-3xl reveal">
          <span className="eyebrow">{tr(ui.skills.eyebrow, lang)}</span>
          <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
            {tr(ui.skills.title, lang)}
          </h2>
          <p className="mt-4 text-[var(--ink-soft)]">{tr(ui.skills.subtitle, lang)}</p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {groups.map((g, idx) => {
            const Icon = groupIcon[g] ?? Wrench;
            const grp = skills[g];
            return (
              <div
                key={g}
                className="bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-6 md:p-7 card-tilt reveal"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-display text-xl">{tr(grp.title, lang)}</h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-5 divide-y divide-[var(--line)]">
                  {grp.items.map((it, i) => (
                    <SkillBar key={i} name={pick(it.name, lang)} level={it.level} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
