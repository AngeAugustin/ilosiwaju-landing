"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Package, Shirt, BarChart3, ArrowRight, Sparkles } from "lucide-react";

const solutions = [
  {
    icon: Package,
    title: "Gestion des stocks",
    description:
      "Suivi des stocks en temps réel, alertes automatiques de rupture, gestion des fournisseurs et analyses détaillées des ventes pour les commerces.",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    badge: "Le plus populaire",
    badgeColor: "bg-violet-100 text-violet-700 border-violet-200",
    hoverBorder: "hover:border-violet-200",
    hoverShadow: "hover:shadow-violet-100/60",
    features: ["Suivi en temps réel", "Réapprovisionnement auto", "Multi-entrepôts"],
    href: "/solutions#gestion-stocks",
  },
  {
    icon: Shirt,
    title: "Gestion pressing",
    description:
      "Gestion complète des opérations pressing & blanchisserie : suivi des commandes, fiches clients, planification des livraisons et facturation.",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    badge: "Nouveau",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
    hoverBorder: "hover:border-blue-200",
    hoverShadow: "hover:shadow-blue-100/60",
    features: ["Cycle de commande", "Notifications SMS", "Rapports de revenus"],
    href: "/solutions#gestion-pressing",
  },
  {
    icon: BarChart3,
    title: "Prochainement",
    description:
      "Nous développons d'autres outils puissants — gestion RH, point de vente, CRM client et bien plus encore. Restez connecté.",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    badge: "Bientôt disponible",
    badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    hoverBorder: "hover:border-emerald-200",
    hoverShadow: "hover:shadow-emerald-100/60",
    features: ["Outils RH", "Point de vente", "CRM"],
    href: "/solutions#bientot",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Solutions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solutions" className="relative py-28 bg-[#FAFAFA] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-white text-[#71717A] text-sm mb-5 shadow-sm">
            <Sparkles size={13} className="text-violet-500" />
            Nos solutions
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] mb-5">
            Chaque outil dont votre
            <br />
            <span className="text-gradient-accent">entreprise a vraiment besoin</span>
          </h2>
          <p className="text-[#71717A] text-lg max-w-xl mx-auto">
            Des produits SaaS conçus spécifiquement pour les réalités opérationnelles
            des marchés émergents.
          </p>
        </motion.div>

        {/* Grille de cartes */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6"
        >
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <motion.div
                key={sol.title}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group relative bg-white rounded-2xl p-7 border border-[#E4E4E7] ${sol.hoverBorder} shadow-sm hover:shadow-xl ${sol.hoverShadow} transition-all duration-300 flex flex-col cursor-pointer`}
              >
                {/* Badge */}
                <span className={`self-start text-xs font-medium px-2.5 py-1 rounded-full border mb-5 ${sol.badgeColor}`}>
                  {sol.badge}
                </span>

                {/* Icône */}
                <div className={`w-11 h-11 rounded-xl ${sol.iconBg} flex items-center justify-center mb-5`}>
                  <Icon size={20} className={sol.iconColor} />
                </div>

                {/* Texte */}
                <h3 className="text-xl font-bold text-[#0B0B0F] mb-3">{sol.title}</h3>
                <p className="text-[#71717A] text-sm leading-relaxed mb-6 flex-1">
                  {sol.description}
                </p>

                {/* Fonctionnalités */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {sol.features.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-2.5 py-1 rounded-md bg-[#F4F4F5] border border-[#E4E4E7] text-[#71717A]"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={sol.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52525B] group-hover:text-violet-600 transition-colors"
                >
                  En savoir plus
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
    </section>
  );
}
