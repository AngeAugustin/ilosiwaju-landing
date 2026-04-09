"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Zap, Building2, Sparkles, Package, Shirt } from "lucide-react";

// ─── Data par produit ──────────────────────────────────────────────────────────

const products = [
  {
    id: "stocks",
    label: "Gestion des stocks",
    Icon: Package,
    accentFrom: "from-violet-600",
    accentTo: "to-blue-500",
    accentShadow: "shadow-violet-500/20",
    plans: [
      {
        name: "Starter",
        icon: Zap,
        iconBg: "bg-slate-100",
        iconColor: "text-slate-600",
        description: "Idéal pour tester la plateforme avec votre commerce.",
        monthlyPrice: 0,
        yearlyPrice: 0,
        cta: "Commencer gratuitement",
        ctaStyle:
          "border border-[#E4E4E7] bg-white text-[#0B0B0F] hover:bg-[#FAFAFA] hover:border-[#D4D4D8] shadow-sm",
        featured: false,
        features: [
          "1 entrepôt",
          "Jusqu'à 100 articles",
          "1 utilisateur",
          "Accès mobile",
          "Support par email",
        ],
        missing: ["Alertes automatiques", "Multi-entrepôts", "Rapports avancés", "API & intégrations"],
      },
      {
        name: "Pro",
        icon: Sparkles,
        iconBg: "bg-violet-100",
        iconColor: "text-violet-600",
        description: "Pour les commerces en croissance qui veulent aller plus loin.",
        monthlyPrice: 12,
        yearlyPrice: 9,
        cta: "Démarrer l'essai gratuit",
        ctaStyle:
          "bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-xl shadow-violet-500/20 hover:opacity-90",
        featured: true,
        badge: "Le plus populaire",
        features: [
          "Multi-entrepôts illimités",
          "Articles illimités",
          "Jusqu'à 5 utilisateurs",
          "Alertes de rupture automatiques",
          "Rapports & analyses avancées",
          "Accès mobile prioritaire",
          "Support prioritaire",
        ],
        missing: ["API & intégrations", "Manager dédié"],
      },
      {
        name: "Business",
        icon: Building2,
        iconBg: "bg-blue-100",
        iconColor: "text-blue-600",
        description: "Pour les structures multi-sites avec des besoins avancés.",
        monthlyPrice: 29,
        yearlyPrice: 23,
        cta: "Contacter l'équipe",
        ctaStyle:
          "border border-[#E4E4E7] bg-white text-[#0B0B0F] hover:bg-[#FAFAFA] hover:border-[#D4D4D8] shadow-sm",
        featured: false,
        features: [
          "Tout le plan Pro",
          "Utilisateurs illimités",
          "API & intégrations tierces",
          "Tableau de bord personnalisé",
          "Rapports exportables (Excel, PDF)",
          "Manager de compte dédié",
          "SLA garanti 99,9%",
        ],
        missing: [],
      },
    ],
  },
  {
    id: "pressing",
    label: "Gestion pressing",
    Icon: Shirt,
    accentFrom: "from-blue-600",
    accentTo: "to-blue-400",
    accentShadow: "shadow-blue-500/20",
    plans: [
      {
        name: "Starter",
        icon: Zap,
        iconBg: "bg-slate-100",
        iconColor: "text-slate-600",
        description: "Idéal pour démarrer la digitalisation de votre pressing.",
        monthlyPrice: 0,
        yearlyPrice: 0,
        cta: "Commencer gratuitement",
        ctaStyle:
          "border border-[#E4E4E7] bg-white text-[#0B0B0F] hover:bg-[#FAFAFA] hover:border-[#D4D4D8] shadow-sm",
        featured: false,
        features: [
          "Jusqu'à 50 commandes / mois",
          "1 utilisateur",
          "Suivi des commandes",
          "Accès mobile",
          "Support par email",
        ],
        missing: ["Notifications SMS", "Livraisons", "Rapports de revenus", "Multi-sites"],
      },
      {
        name: "Pro",
        icon: Sparkles,
        iconBg: "bg-blue-100",
        iconColor: "text-blue-600",
        description: "Pour les pressings actifs qui veulent gagner en efficacité.",
        monthlyPrice: 15,
        yearlyPrice: 12,
        cta: "Démarrer l'essai gratuit",
        ctaStyle:
          "bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-xl shadow-blue-500/20 hover:opacity-90",
        featured: true,
        badge: "Le plus populaire",
        features: [
          "Commandes illimitées",
          "Jusqu'à 5 utilisateurs",
          "Notifications SMS clients",
          "Fiches clients complètes",
          "Planification des livraisons",
          "Rapports de revenus",
          "Support prioritaire",
        ],
        missing: ["Multi-sites", "API & intégrations"],
      },
      {
        name: "Business",
        icon: Building2,
        iconBg: "bg-indigo-100",
        iconColor: "text-indigo-600",
        description: "Pour les blanchisseries multi-sites avec des besoins avancés.",
        monthlyPrice: 35,
        yearlyPrice: 28,
        cta: "Contacter l'équipe",
        ctaStyle:
          "border border-[#E4E4E7] bg-white text-[#0B0B0F] hover:bg-[#FAFAFA] hover:border-[#D4D4D8] shadow-sm",
        featured: false,
        features: [
          "Tout le plan Pro",
          "Utilisateurs illimités",
          "Multi-sites & succursales",
          "Facturation automatisée",
          "API & intégrations tierces",
          "Manager de compte dédié",
          "SLA garanti 99,9%",
        ],
        missing: [],
      },
    ],
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────

export default function Pricing() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [yearly, setYearly] = useState(false);

  const product = products[activeProduct];

  return (
    <section id="pricing" className="relative py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(124,58,237,0.04),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A] text-sm mb-5 shadow-sm">
            <Sparkles size={13} className="text-violet-500" />
            Tarifs
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] mb-5">
            Un prix pour chaque
            <br />
            <span className="text-gradient-accent">outil, chaque besoin</span>
          </h2>
          <p className="text-[#71717A] text-lg max-w-xl mx-auto mb-8">
            Chaque solution a ses propres tarifs. Commencez gratuitement, évoluez selon vos besoins.
          </p>

          {/* Sélecteur de produit */}
          <div className="inline-flex items-center gap-2 bg-[#F4F4F5] rounded-xl p-1 mb-6">
            {products.map((p, i) => {
              const Icon = p.Icon;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveProduct(i)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeProduct === i
                      ? "bg-white text-[#0B0B0F] shadow-sm"
                      : "text-[#71717A] hover:text-[#0B0B0F]"
                  }`}
                >
                  <Icon size={14} />
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* Toggle mensuel / annuel */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-3 bg-[#F4F4F5] rounded-xl p-1">
              <button
                onClick={() => setYearly(false)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  !yearly
                    ? "bg-white text-[#0B0B0F] shadow-sm"
                    : "text-[#71717A] hover:text-[#0B0B0F]"
                }`}
              >
                Mensuel
              </button>
              <button
                onClick={() => setYearly(true)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  yearly
                    ? "bg-white text-[#0B0B0F] shadow-sm"
                    : "text-[#71717A] hover:text-[#0B0B0F]"
                }`}
              >
                Annuel
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Grille de plans */}
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-3 gap-6 items-start"
          >
            {product.plans.map((plan, i) => {
              const PlanIcon = plan.icon;
              const price =
                plan.monthlyPrice === 0
                  ? null
                  : yearly
                  ? plan.yearlyPrice
                  : plan.monthlyPrice;

              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`relative rounded-2xl p-7 border flex flex-col ${
                    plan.featured
                      ? "border-violet-200 bg-white shadow-2xl shadow-violet-100/60 scale-[1.02]"
                      : "border-[#E4E4E7] bg-white shadow-sm"
                  }`}
                >
                  {/* Badge "populaire" */}
                  {plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-md">
                        <Sparkles size={10} />
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  {/* Icône + nom */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded-xl ${plan.iconBg} flex items-center justify-center`}
                    >
                      <PlanIcon size={18} className={plan.iconColor} />
                    </div>
                    <div className="font-bold text-[#0B0B0F] text-lg">{plan.name}</div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#71717A] mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Prix */}
                  <div className="mb-7">
                    {price === null ? (
                      <div className="text-4xl font-black text-[#0B0B0F]">Gratuit</div>
                    ) : (
                      <div className="flex items-end gap-1">
                        <span className="text-4xl font-black text-[#0B0B0F]">{price}€</span>
                        <span className="text-[#A1A1AA] text-sm mb-1.5">/ mois</span>
                      </div>
                    )}
                    {yearly && price !== null && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-xs text-emerald-600 font-medium mt-1"
                      >
                        Soit {price * 12}€ / an — économisez{" "}
                        {(plan.monthlyPrice - price) * 12}€
                      </motion.p>
                    )}
                  </div>

                  {/* Bouton CTA */}
                  <a
                    href="#"
                    className={`w-full text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 mb-7 block ${plan.ctaStyle}`}
                  >
                    {plan.cta}
                  </a>

                  {/* Séparateur */}
                  <div className="h-px bg-[#F4F4F5] mb-6" />

                  {/* Fonctionnalités */}
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-[#52525B]"
                      >
                        <Check
                          size={15}
                          className={`mt-0.5 shrink-0 ${
                            plan.featured ? "text-violet-500" : "text-emerald-500"
                          }`}
                        />
                        {f}
                      </li>
                    ))}
                    {plan.missing.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-[#D4D4D8] line-through"
                      >
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-[#E4E4E7]"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Note bas de page */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-[#A1A1AA] mt-10"
        >
          Tous les plans incluent 14 jours d'essai gratuit. Pas de carte bancaire requise.
          Résiliable à tout moment.
        </motion.p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
    </section>
  );
}
