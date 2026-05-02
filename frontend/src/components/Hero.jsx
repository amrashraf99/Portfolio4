import React from "react";
import { Download, ArrowRight, MapPin, Mail, Phone, Linkedin, Sparkles } from "lucide-react";
import { useLanguage, pick, tr } from "../context/LanguageContext";
import { profile, stats } from "../data/mock";
import { ui } from "../i18n/translations";

const Hero = () => {
  const { lang } = useLanguage();

  const onContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
      {/* Soft warm gradient backdrop, kept under 20% intensity */}
      <div className="absolute inset-0 -z-10 gradient-warm opacity-70" />
      <div className="absolute -top-40 ltr:right-[-12%] rtl:left-[-12%] w-[520px] h-[520px] rounded-full bg-[#E8DDC4] blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-0 ltr:left-[-10%] rtl:right-[-10%] w-[420px] h-[420px] rounded-full bg-[#EFE7D6] blur-3xl opacity-60 -z-10" />

      <div className="container-px max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 fade-in-up">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-alt)] border border-[var(--line)] text-xs font-mono uppercase tracking-widest text-[var(--ink-soft)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--sage)] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--sage)]" />
            </span>
            {tr(ui.hero.badge, lang)}
          </span>

          <h1 className="font-display mt-7 text-[2.5rem] sm:text-6xl lg:text-[4.6rem] leading-[1.02] font-medium">
            {pick(profile.name, lang)}.
            <span className="block text-[var(--accent-strong)] italic font-light">
              {lang === "ar" ? "أرقام بثوب تصميم." : "Numbers, dressed in design."}
            </span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-[var(--ink-soft)] leading-relaxed max-w-2xl">
            {pick(profile.shortBio, lang)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Download size={16} /> {tr(ui.hero.downloadCv, lang)}
            </a>
            <button onClick={onContact} className="btn-ghost">
              {tr(ui.hero.contactMe, lang)} <ArrowRight size={16} className="rtl:rotate-180" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
            <span className="inline-flex items-center gap-2"><MapPin size={14} /> {pick(profile.location, lang)}</span>
            <span className="divider-dot" />
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 link-underline hover:text-[var(--ink)]">
              <Mail size={14} /> {profile.email}
            </a>
            <span className="divider-dot" />
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 link-underline hover:text-[var(--ink)]">
              <Phone size={14} /> {profile.phone}
            </a>
            <span className="divider-dot" />
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 link-underline hover:text-[var(--ink)]">
              <Linkedin size={14} /> LinkedIn
            </a>
          </div>
        </div>

        {/* Right side: monogram "profile" placeholder card */}
        <div className="lg:col-span-5 relative fade-in-up" style={{ animationDelay: "120ms" }}>
          <div className="relative aspect-[4/5] max-w-md mx-auto">
            <div className="absolute inset-0 rounded-[28px] border border-[var(--line)] bg-[var(--bg-alt)] overflow-hidden shadow-[0_30px_70px_-40px_rgba(24,18,15,0.4)]">
              <div className="absolute inset-0 paper-grain" />
              <div className="absolute inset-0 flex flex-col">
                <div className="flex items-center justify-between px-5 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">portfolio.v1</span>
                  <span className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#E8DDC4]" />
                    <span className="w-2 h-2 rounded-full bg-[#C9A961]" />
                    <span className="w-2 h-2 rounded-full bg-[var(--ink)]" />
                  </span>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-display text-[10rem] leading-none text-[var(--ink)]">A</div>
                    <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-[var(--muted)] mt-2">
                      Amr · Ashraf
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[var(--muted)]">JED — SA</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--accent-strong)]">
                    <Sparkles size={10} /> CFA-curious
                  </span>
                </div>
              </div>
            </div>
            {/* floating badge */}
            <div className="absolute -bottom-6 ltr:-left-6 rtl:-right-6 bg-[var(--ink)] text-[var(--bg)] rounded-2xl px-5 py-4 shadow-xl animate-float-slow">
              <div className="font-display text-3xl leading-none">{profile.yearsExperience}+</div>
              <div className="font-mono text-[10px] uppercase tracking-widest mt-1 opacity-80">
                {lang === "ar" ? "سنوات خبرة" : "Yrs experience"}
              </div>
            </div>
            <div className="absolute -top-5 ltr:-right-5 rtl:-left-5 bg-[var(--bg-alt)] border border-[var(--line)] rounded-2xl px-4 py-3 shadow-lg">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                {lang === "ar" ? "تخصص" : "Specialty"}
              </div>
              <div className="font-display text-base mt-0.5">ZATCA + Daftra</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stat strip */}
      <div className="container-px max-w-7xl mx-auto mt-20 lg:mt-28">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <div key={i} className="bg-[var(--bg)] px-6 py-7">
              <div className="font-display text-3xl md:text-4xl text-[var(--ink)]">{s.value}</div>
              <div className="mt-1 text-xs md:text-sm text-[var(--muted)] font-mono uppercase tracking-widest">
                {tr(s.label, lang)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
