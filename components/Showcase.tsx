"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Shirt, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: "inventory",
    label: "Gestion des stocks",
    icon: Package,
    color: "from-violet-600 to-violet-400",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    headline: "Connaissez votre stock, boostez vos ventes",
    description:
      "Suivez chaque article en temps réel sur plusieurs sites. Recevez des alertes automatiques avant la rupture de stock et prenez de meilleures décisions d'achat grâce aux analyses intégrées.",
    mockup: {
      title: "Vue d'ensemble du stock",
      stats: [
        { label: "Références totales", value: "1 284", up: true },
        { label: "Stock faible", value: "12", up: false },
        { label: "Ventes du mois", value: "3 942", up: true },
      ],
      rows: [
        { name: "Nike Air Max 90", qty: 34, status: "good" },
        { name: "Jean Levi's 501", qty: 8, status: "low" },
        { name: "Sweat Adidas", qty: 52, status: "good" },
        { name: "Polo Blanc", qty: 3, status: "critical" },
      ],
    },
  },
  {
    id: "laundry",
    label: "Gestion pressing",
    icon: Shirt,
    color: "from-blue-600 to-cyan-400",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    headline: "Les commandes entrent, le linge ressort propre",
    description:
      "Gérez le cycle complet du pressing de la réception à la livraison. Suivez le statut des commandes, envoyez des SMS à vos clients et encaissez les paiements — tout en un.",
    mockup: {
      title: "Commandes en cours",
      stats: [
        { label: "Commandes du jour", value: "47", up: true },
        { label: "En traitement", value: "23", up: true },
        { label: "Prêt à retirer", value: "9", up: false },
      ],
      rows: [
        { name: "Commande #2841 — Kofi M.", qty: 5, status: "good" },
        { name: "Commande #2842 — Ama S.", qty: 12, status: "low" },
        { name: "Commande #2843 — Kwame A.", qty: 3, status: "critical" },
        { name: "Commande #2844 — Abena T.", qty: 8, status: "good" },
      ],
    },
  },
];

const statusColors: Record<string, string> = {
  good: "bg-emerald-100 text-emerald-700",
  low: "bg-yellow-100 text-yellow-700",
  critical: "bg-red-100 text-red-700",
};
const statusLabels: Record<string, string> = {
  good: "En stock",
  low: "Stock faible",
  critical: "Critique",
};

export default function Showcase() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const Icon = slide.icon;

  const prev = () => setActive((a) => (a - 1 + slides.length) % slides.length);
  const next = () => setActive((a) => (a + 1) % slides.length);

  return (
    <section id="showcase" className="relative py-28 bg-[#FAFAFA] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-4">
            Aperçu produit
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] mb-5">
            Voyez-le en action
          </h2>
          <p className="text-[#71717A] text-lg max-w-xl mx-auto">
            Un aperçu des interfaces claires et rapides que votre équipe adorera utiliser chaque jour.
          </p>
        </motion.div>

        {/* Onglets */}
        <div className="flex justify-center gap-3 mb-10">
          {slides.map((s, i) => {
            const SIcon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border ${
                  active === i
                    ? `bg-gradient-to-r ${s.color} text-white border-transparent shadow-md`
                    : "text-[#52525B] border-[#E4E4E7] bg-white hover:text-[#0B0B0F] hover:border-[#D4D4D8] shadow-sm"
                }`}
              >
                <SIcon size={14} />
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Panneau */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Gauche : texte */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + "-text"}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
            >
              <div className={`w-14 h-14 rounded-2xl ${slide.iconBg} flex items-center justify-center mb-6`}>
                <Icon size={24} className={slide.iconColor} />
              </div>
              <h3 className="text-3xl font-black text-[#0B0B0F] mb-4">{slide.headline}</h3>
              <p className="text-[#71717A] text-base leading-relaxed mb-8">{slide.description}</p>

              <div className="flex items-center gap-4">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-xl border border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] flex items-center justify-center text-[#71717A] hover:text-[#0B0B0F] transition-all shadow-sm"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex gap-1.5">
                  {slides.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === active ? "w-6 bg-[#0B0B0F]" : "w-1.5 bg-[#D4D4D8]"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-xl border border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] flex items-center justify-center text-[#71717A] hover:text-[#0B0B0F] transition-all shadow-sm"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Droite : interface mockup */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + "-ui"}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl border border-[#E4E4E7] overflow-hidden shadow-xl"
            >
              {/* Barre du haut */}
              <div className="px-5 py-4 border-b border-[#F4F4F5] flex items-center justify-between bg-[#FAFAFA]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
                <span className="text-xs text-[#A1A1AA] font-medium">{slide.mockup.title}</span>
                <div className="w-16" />
              </div>

              {/* Statistiques */}
              <div className="grid grid-cols-3 divide-x divide-[#F4F4F5] border-b border-[#F4F4F5]">
                {slide.mockup.stats.map((s) => (
                  <div key={s.label} className="px-5 py-4">
                    <div className="text-xl font-bold text-[#0B0B0F]">{s.value}</div>
                    <div className="text-xs text-[#A1A1AA] mt-0.5">{s.label}</div>
                    <div className={`text-xs mt-1 font-medium ${s.up ? "text-emerald-600" : "text-red-500"}`}>
                      {s.up ? "↑" : "↓"} vs semaine dernière
                    </div>
                  </div>
                ))}
              </div>

              {/* Tableau */}
              <div className="p-4">
                <div className="space-y-2">
                  {slide.mockup.rows.map((row, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAFAFA] hover:bg-[#F4F4F5] transition-colors"
                    >
                      <span className="text-sm text-[#0B0B0F] font-medium truncate max-w-[55%]">
                        {row.name}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#A1A1AA]">{row.qty} articles</span>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColors[row.status]}`}>
                          {statusLabels[row.status]}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
    </section>
  );
}
