import React from "react";
import { Quote } from "lucide-react";
import { useLanguage, pick, tr } from "../context/LanguageContext";
import { testimonials } from "../data/mock";
import { ui } from "../i18n/translations";

const Testimonials = () => {
  const { lang } = useLanguage();
  return (
    <section className="section bg-[var(--bg-alt)] border-y border-[var(--line)]">
      <div className="container-px max-w-7xl mx-auto">
        <div className="max-w-3xl reveal">
          <span className="eyebrow">{tr(ui.testimonials.eyebrow, lang)}</span>
          <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
            {tr(ui.testimonials.title, lang)}
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <figure
              key={t.id}
              className="relative bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-7 card-tilt reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote size={28} className="text-[var(--accent-strong)]/40 absolute ltr:right-6 rtl:left-6 top-6" />
              <blockquote className="font-display text-xl md:text-2xl leading-snug text-[var(--ink)]">
                &ldquo;{pick(t.quote, lang)}&rdquo;
              </blockquote>
              <figcaption className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                — {pick(t.name, lang)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
