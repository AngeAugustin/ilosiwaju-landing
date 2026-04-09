"use client";

import { motion } from "framer-motion";
import { Zap, Cloud, TrendingUp, Smartphone } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Facile à utiliser",
    description:
      "Des interfaces intuitives conçues pour que votre équipe soit opérationnelle en quelques minutes — sans formation.",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
  },
  {
    icon: Cloud,
    title: "100% cloud",
    description:
      "Hébergé, mis à jour et sauvegardé automatiquement. Vos données sont sécurisées et toujours accessibles.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    icon: TrendingUp,
    title: "Conçu pour grandir",
    description:
      "Démarrez petit, évoluez vite. Notre plateforme s'adapte à vous, de 1 à 1000+ opérations par jour.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-200",
  },
  {
    icon: Smartphone,
    title: "Accessible partout",
    description:
      "Design mobile-first pour que votre équipe reste productive depuis n'importe quel appareil, n'importe où.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Gauche : titre */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-violet-600 text-sm font-semibold uppercase tracking-widest mb-4">
              Pourquoi nous choisir
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] leading-tight mb-6">
              Un logiciel qui travaille
              <br />
              <span className="text-gradient-accent">aussi dur que vous</span>
            </h2>
            <p className="text-[#71717A] text-lg leading-relaxed mb-10">
              ILOSIWAJU a été conçu pour les entrepreneurs qui ont besoin d'outils
              puissants sans complexité. Chaque fonctionnalité est intentionnelle.
            </p>

            {/* Statistiques */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "99,9%", label: "Disponibilité" },
                { value: "<1s", label: "Temps de chargement" },
                { value: "24/7", label: "Support" },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 border-violet-200 pl-4">
                  <div className="text-2xl font-black text-[#0B0B0F] mb-1">{stat.value}</div>
                  <div className="text-xs text-[#A1A1AA] uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Droite : cartes */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-5 border border-[#E4E4E7] hover:border-[#D4D4D8] hover:shadow-lg transition-all duration-300 shadow-sm"
                >
                  <div className={`w-10 h-10 rounded-xl ${feat.bg} border ${feat.border} flex items-center justify-center mb-4`}>
                    <Icon size={18} className={feat.color} />
                  </div>
                  <h3 className="text-base font-bold text-[#0B0B0F] mb-2">{feat.title}</h3>
                  <p className="text-xs text-[#71717A] leading-relaxed">{feat.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
