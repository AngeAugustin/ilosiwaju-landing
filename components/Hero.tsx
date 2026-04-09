"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, TrendingUp, Package, Shirt } from "lucide-react";
import MosaicBackground from "./MosaicBackground";

const floatingCards = [
  {
    icon: Package,
    label: "Inventaire",
    value: "+24%",
    color: "from-violet-50 to-violet-50/50",
    border: "border-violet-200",
    shadow: "shadow-violet-100",
    iconColor: "text-violet-600",
    position: "top-[15%] right-[8%] md:right-[12%]",
  },
  {
    icon: Shirt,
    label: "Commandes aujourd'hui",
    value: "142",
    color: "from-blue-50 to-blue-50/50",
    border: "border-blue-200",
    shadow: "shadow-blue-100",
    iconColor: "text-blue-600",
    position: "bottom-[20%] right-[5%] md:right-[8%]",
  },
  {
    icon: TrendingUp,
    label: "Chiffre d'affaires",
    value: "↑ 18%",
    color: "from-emerald-50 to-emerald-50/50",
    border: "border-emerald-200",
    shadow: "shadow-emerald-100",
    iconColor: "text-emerald-600",
    position: "top-[40%] left-[2%] md:left-[5%]",
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <MosaicBackground />

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-200 bg-violet-50 text-violet-700 text-sm font-medium mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            Accès anticipé — rejoignez la liste d'attente
          </motion.div>

          {/* Titre */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6"
          >
            <span className="text-[#0B0B0F]">La plateforme SaaS</span>
            <br />
            <span className="text-gradient-accent">tout-en-un pour</span>
            <br />
            <span className="text-[#0B0B0F]">votre entreprise.</span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-[#52525B] leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Gérez votre inventaire, suivez vos commandes de pressing et développez
            votre activité — depuis une seule plateforme premium conçue pour les
            entrepreneurs modernes.
          </motion.p>

          {/* Boutons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-500 shadow-xl shadow-violet-500/20 overflow-hidden"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="relative">Commencer gratuitement</span>
              <ArrowRight size={16} className="relative group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#solutions"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-[#52525B] hover:text-[#0B0B0F] border border-[#E4E4E7] hover:border-[#D4D4D8] bg-white hover:bg-[#FAFAFA] transition-all duration-200 shadow-sm"
            >
              <Play size={15} className="fill-current" />
              Voir les solutions
            </motion.a>
          </motion.div>

          {/* Réassurance */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-[#A1A1AA]"
          >
            {["Sans carte bancaire", "14 jours d'essai gratuit", "Résiliable à tout moment"].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-violet-400" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Cartes flottantes */}
      {floatingCards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 + i * 0.15 }}
            className={`absolute hidden lg:flex z-20 ${card.position}`}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
              className={`rounded-2xl p-4 min-w-[150px] bg-gradient-to-br ${card.color} border ${card.border} shadow-lg ${card.shadow}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className={card.iconColor} />
                <span className="text-xs text-[#71717A]">{card.label}</span>
              </div>
              <div className="text-xl font-bold text-[#0B0B0F]">{card.value}</div>
            </motion.div>
          </motion.div>
        );
      })}
    </section>
  );
}
