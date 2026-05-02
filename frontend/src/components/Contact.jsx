import React, { useState } from "react";
import axios from "axios";
import { Mail, Phone, MessageCircle, Linkedin, MapPin, Send } from "lucide-react";
import { useLanguage, tr } from "../context/LanguageContext";
import { profile } from "../data/mock";
import { ui } from "../i18n/translations";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "";
const API = BACKEND_URL ? `${BACKEND_URL}/api` : "";
const HAS_BACKEND = Boolean(BACKEND_URL);

const Contact = () => {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error(lang === "ar" ? "يرجى إكمال الحقول المطلوبة" : "Please fill required fields");
      return;
    }
    setSubmitting(true);

    // If no backend configured → open the user's email client with a pre-filled message.
    if (!HAS_BACKEND) {
      const subj = encodeURIComponent(form.subject || (lang === "ar" ? "رسالة من الموقع" : "Message from portfolio"));
      const body = encodeURIComponent(
        `${lang === "ar" ? "الاسم" : "Name"}: ${form.name}\n` +
          `${lang === "ar" ? "البريد" : "Email"}: ${form.email}\n\n` +
          `${form.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subj}&body=${body}`;
      toast.success(
        lang === "ar"
          ? "جاري فتح برنامج البريد الإلكتروني لديك..."
          : "Opening your email client..."
      );
      setSubmitting(false);
      return;
    }

    try {
      await axios.post(`${API}/contact`, {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      toast.success(
        lang === "ar"
          ? "تم إرسال رسالتك بنجاح. سأعود إليك قريبًا."
          : "Message sent successfully. I'll get back to you soon."
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const detail = err?.response?.data?.detail;
      const msg =
        typeof detail === "string"
          ? detail
          : lang === "ar"
          ? "تعذّر إرسال الرسالة. حاول مرة أخرى."
          : "Could not send the message. Please try again.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const channels = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, "")}`,
    },
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-px max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 reveal">
            <span className="eyebrow">{tr(ui.contact.eyebrow, lang)}</span>
            <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
              {tr(ui.contact.title, lang)}
            </h2>
            <p className="mt-4 text-[var(--ink-soft)] leading-relaxed">{tr(ui.contact.subtitle, lang)}</p>

            <div className="mt-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] mb-3">
                {tr(ui.contact.or, lang)}
              </div>
              <ul className="space-y-2.5">
                {channels.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <li key={i}>
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 px-4 py-3.5 rounded-xl bg-[var(--bg-alt)] border border-[var(--line)] hover:border-[var(--ink)] transition-colors"
                      >
                        <span className="w-10 h-10 rounded-lg bg-[var(--bg-soft)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)] text-[var(--ink)] flex items-center justify-center transition-colors">
                          <Icon size={16} />
                        </span>
                        <span className="text-sm text-[var(--ink-soft)] group-hover:text-[var(--ink)] transition-colors">
                          {c.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
                <li className="flex items-center gap-3 text-sm text-[var(--muted)] mt-3">
                  <MapPin size={14} />
                  {lang === "ar" ? "جدة، المملكة العربية السعودية" : "Jeddah, Saudi Arabia"}
                </li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-7 bg-[var(--bg-alt)] border border-[var(--line)] rounded-3xl p-7 md:p-9 reveal"
            style={{ transitionDelay: "120ms" }}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label={tr(ui.contact.name, lang)}
                value={form.name}
                onChange={onChange("name")}
                required
              />
              <Field
                label={tr(ui.contact.email, lang)}
                type="email"
                value={form.email}
                onChange={onChange("email")}
                required
              />
              <div className="sm:col-span-2">
                <Field
                  label={tr(ui.contact.subject, lang)}
                  value={form.subject}
                  onChange={onChange("subject")}
                />
              </div>
              <div className="sm:col-span-2">
                <Field
                  label={tr(ui.contact.message, lang)}
                  value={form.message}
                  onChange={onChange("message")}
                  textarea
                  required
                />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end">
              <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
                <Send size={16} className="rtl:rotate-180" />
                {submitting
                  ? lang === "ar"
                    ? "جارٍ الإرسال..."
                    : "Sending..."
                  : tr(ui.contact.send, lang)}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, value, onChange, type = "text", required, textarea }) => (
  <label className="block group">
    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
      {label}
      {required && <span className="text-[var(--accent-strong)]"> *</span>}
    </span>
    {textarea ? (
      <textarea
        rows={5}
        required={required}
        value={value}
        onChange={onChange}
        className="mt-1.5 w-full resize-none bg-transparent border-b border-[var(--line)] py-2.5 outline-none focus:border-[var(--ink)] transition-colors placeholder:text-[var(--muted)]"
      />
    ) : (
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="mt-1.5 w-full bg-transparent border-b border-[var(--line)] py-2.5 outline-none focus:border-[var(--ink)] transition-colors placeholder:text-[var(--muted)]"
      />
    )}
  </label>
);

export default Contact;
