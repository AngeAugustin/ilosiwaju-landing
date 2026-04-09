"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageSquare,
  Clock,
  ArrowRight,
  Sparkles,
  Package,
  Shirt,
  BarChart3,
  HelpCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── Data ──────────────────────────────────────────────────────────────────────

const subjects = [
  { value: "", label: "Choisissez un sujet…" },
  { value: "stocks", label: "Gestion des stocks", icon: Package },
  { value: "pressing", label: "Gestion pressing", icon: Shirt },
  { value: "demo", label: "Demande de démo", icon: BarChart3 },
  { value: "pricing", label: "Question sur les tarifs", icon: Sparkles },
  { value: "support", label: "Support technique", icon: HelpCircle },
  { value: "other", label: "Autre", icon: MessageSquare },
];

const infos = [
  {
    icon: Mail,
    title: "Email",
    value: "contact@ilosiwaju.com",
    sub: "Nous répondons sous 24h",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    icon: Clock,
    title: "Disponibilité",
    value: "Lun – Ven, 8h – 18h",
    sub: "Heure d'Afrique de l'Ouest (UTC+1)",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: MessageSquare,
    title: "Temps de réponse",
    value: "< 24 heures",
    sub: "Pour toute demande commerciale",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
];

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  return (
    <main>
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(124,58,237,0.06),transparent)] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A] text-sm mb-6 shadow-sm">
              <MessageSquare size={13} className="text-violet-500" />
              Contact
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-[#0B0B0F] mb-5 leading-tight">
              Parlons de votre
              <br />
              <span className="text-gradient-accent">projet ensemble</span>
            </h1>
            <p className="text-[#71717A] text-lg leading-relaxed">
              Une question, une demande de démo ou un besoin spécifique ?
              Notre équipe vous répond sous 24h.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
      </section>

      {/* ── Form + Info ───────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#FAFAFA] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-start">

            {/* ── Formulaire ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-white rounded-2xl border border-[#E4E4E7] p-8 shadow-sm"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center text-center py-16 gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 size={32} className="text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-black text-[#0B0B0F]">
                    Message envoyé !
                  </h3>
                  <p className="text-[#71717A] max-w-sm leading-relaxed">
                    Merci pour votre message. Notre équipe reviendra vers vous
                    sous 24 heures ouvrées.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        firstName: "",
                        lastName: "",
                        email: "",
                        company: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="text-sm text-violet-600 hover:text-violet-700 underline underline-offset-4 transition-colors"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-2xl font-black text-[#0B0B0F] mb-1">
                    Envoyez-nous un message
                  </h2>
                  <p className="text-sm text-[#71717A] mb-8">
                    Tous les champs marqués <span className="text-red-400">*</span> sont obligatoires.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Prénom + Nom */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#0B0B0F] mb-1.5">
                          Prénom <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          required
                          placeholder="Kofi"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-sm text-[#0B0B0F] placeholder-[#A1A1AA] focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#0B0B0F] mb-1.5">
                          Nom <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          required
                          placeholder="Asante"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-sm text-[#0B0B0F] placeholder-[#A1A1AA] focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-[#0B0B0F] mb-1.5">
                        Adresse email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="kofi@monentreprise.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-sm text-[#0B0B0F] placeholder-[#A1A1AA] focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all"
                      />
                    </div>

                    {/* Entreprise */}
                    <div>
                      <label className="block text-sm font-medium text-[#0B0B0F] mb-1.5">
                        Entreprise{" "}
                        <span className="text-[#A1A1AA] font-normal">(optionnel)</span>
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Nom de votre entreprise"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-sm text-[#0B0B0F] placeholder-[#A1A1AA] focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all"
                      />
                    </div>

                    {/* Sujet */}
                    <div>
                      <label className="block text-sm font-medium text-[#0B0B0F] mb-1.5">
                        Sujet <span className="text-red-400">*</span>
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-sm text-[#0B0B0F] focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all appearance-none cursor-pointer"
                      >
                        {subjects.map((s) => (
                          <option key={s.value} value={s.value} disabled={s.value === ""}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-[#0B0B0F] mb-1.5">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Décrivez votre besoin ou votre question…"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-sm text-[#0B0B0F] placeholder-[#A1A1AA] focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white text-sm font-semibold shadow-lg shadow-violet-500/20 hover:opacity-90 transition-opacity disabled:opacity-70 overflow-hidden"
                    >
                      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                      {loading ? (
                        <>
                          <svg
                            className="animate-spin h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v8z"
                            />
                          </svg>
                          Envoi en cours…
                        </>
                      ) : (
                        <>
                          <Send size={15} className="relative" />
                          <span className="relative">Envoyer le message</span>
                          <ArrowRight
                            size={15}
                            className="relative group-hover:translate-x-1 transition-transform"
                          />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </motion.div>

            {/* ── Infos de contact ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-5"
            >
              {infos.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className={`flex items-start gap-4 p-5 rounded-2xl border ${info.border} ${info.bg}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                      <Icon size={18} className={info.color} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wide mb-0.5">
                        {info.title}
                      </div>
                      <div className="text-sm font-bold text-[#0B0B0F]">{info.value}</div>
                      <div className="text-xs text-[#71717A] mt-0.5">{info.sub}</div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Solutions rapides */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="bg-white rounded-2xl border border-[#E4E4E7] p-5 shadow-sm"
              >
                <h3 className="text-sm font-bold text-[#0B0B0F] mb-4">
                  Vous cherchez peut-être…
                </h3>
                <ul className="space-y-2.5">
                  {[
                    { label: "Voir nos solutions", href: "/solutions" },
                    { label: "Consulter les tarifs", href: "/#pricing" },
                    { label: "Démarrer l'essai gratuit", href: "#" },
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="group flex items-center justify-between text-sm text-[#52525B] hover:text-[#0B0B0F] transition-colors py-1"
                      >
                        {link.label}
                        <ArrowRight
                          size={13}
                          className="text-[#A1A1AA] group-hover:translate-x-1 group-hover:text-[#0B0B0F] transition-all"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* CTA démo */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="relative rounded-2xl overflow-hidden p-6"
              >
                <div className="absolute inset-0 bg-[#0B0B0F]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(124,58,237,0.25),transparent)]" />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium mb-3">
                    <Sparkles size={11} />
                    Démo gratuite
                  </div>
                  <h3 className="text-base font-black text-white mb-2">
                    Voir la plateforme en action ?
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                    Réservez une démonstration personnalisée avec notre équipe.
                    30 minutes, sans engagement.
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#0B0B0F] text-xs font-semibold hover:bg-[#F4F4F5] transition-colors"
                  >
                    Réserver une démo
                    <ArrowRight size={13} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
