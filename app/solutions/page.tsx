"use client";

import { motion } from "framer-motion";
import {
  Package,
  Shirt,
  BarChart3,
  Bell,
  Warehouse,
  History,
  Users,
  TrendingUp,
  MessageSquare,
  Truck,
  FileText,
  DollarSign,
  ArrowRight,
  Sparkles,
  ShoppingCart,
  Store,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";

// ─── Data ─────────────────────────────────────────────────────────────────────

const stocksFeatures = [
  {
    icon: TrendingUp,
    title: "Suivi en temps réel",
    description:
      "Visualisez vos niveaux de stock en direct depuis n'importe quel appareil connecté.",
  },
  {
    icon: Bell,
    title: "Alertes de rupture",
    description:
      "Recevez des notifications automatiques avant de manquer de produits essentiels.",
  },
  {
    icon: Warehouse,
    title: "Multi-entrepôts",
    description:
      "Gérez plusieurs points de vente ou entrepôts depuis une interface unifiée.",
  },
  {
    icon: History,
    title: "Historique complet",
    description:
      "Tracez chaque entrée et sortie de stock avec horodatage et responsable associé.",
  },
  {
    icon: Users,
    title: "Gestion fournisseurs",
    description:
      "Centralisez vos contacts fournisseurs, commandes et délais de livraison.",
  },
  {
    icon: BarChart3,
    title: "Rapports & analyses",
    description:
      "Visualisez vos tendances de ventes et optimisez vos achats avec des données claires.",
  },
];

const pressingFeatures = [
  {
    icon: Package,
    title: "Suivi des commandes",
    description:
      "De la réception au retrait client, chaque étape du cycle est tracée en temps réel.",
  },
  {
    icon: Users,
    title: "Fiches clients",
    description:
      "Historique des commandes, préférences et coordonnées centralisés par client.",
  },
  {
    icon: MessageSquare,
    title: "Notifications SMS",
    description:
      "Alertez automatiquement vos clients quand leur linge est prêt à être récupéré.",
  },
  {
    icon: Truck,
    title: "Planification livraisons",
    description:
      "Organisez vos tournées de livraison et optimisez vos itinéraires facilement.",
  },
  {
    icon: FileText,
    title: "Facturation intégrée",
    description:
      "Générez et envoyez des factures professionnelles directement depuis l'application.",
  },
  {
    icon: DollarSign,
    title: "Rapports de revenus",
    description:
      "Suivez vos recettes journalières, hebdomadaires et mensuelles avec des graphiques clairs.",
  },
];

const comingSoon = [
  {
    icon: Users,
    title: "Gestion RH",
    description:
      "Gérez votre équipe, les salaires, les congés et le planning de travail en quelques clics.",
    color: "text-emerald-600",
    iconBg: "bg-emerald-100",
    tags: ["Paie", "Congés", "Planning"],
  },
  {
    icon: ShoppingCart,
    title: "Point de vente (POS)",
    description:
      "Une caisse tactile simple et rapide, parfaite pour les commerces de détail africains.",
    color: "text-orange-600",
    iconBg: "bg-orange-100",
    tags: ["Caisse", "Reçus", "Inventaire synchronisé"],
  },
  {
    icon: Store,
    title: "CRM Client",
    description:
      "Suivez et fidélisez vos clients, automatisez vos relances et boostez vos ventes récurrentes.",
    color: "text-pink-600",
    iconBg: "bg-pink-100",
    tags: ["Fidélité", "Relances auto", "Analytics"],
  },
];

// ─── Mock UI — Inventaire ─────────────────────────────────────────────────────

function StocksMockup() {
  const items = [
    { name: "Tissu Wax Premium", qty: 124, status: "normal" },
    { name: "Soie Blanche Lycra", qty: 8, status: "low" },
    { name: "Coton Uni Bleu", qty: 0, status: "out" },
    { name: "Broderie Dorée", qty: 45, status: "normal" },
    { name: "Lin Naturel Écru", qty: 23, status: "normal" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E4E4E7] shadow-2xl shadow-violet-100/40 overflow-hidden">
      {/* Window chrome */}
      <div className="px-4 py-3 border-b border-[#F4F4F5] bg-[#FAFAFA] flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-xs text-[#A1A1AA] mx-auto">ILOSIWAJU — Inventaire</span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 divide-x divide-[#F4F4F5]">
        {[
          { label: "Articles actifs", value: "312", alert: false },
          { label: "Valeur stock", value: "4,2M XOF", alert: false },
          { label: "Alertes", value: "3", alert: true },
        ].map((s) => (
          <div key={s.label} className="px-4 py-3 text-center">
            <div
              className={`text-lg font-black ${
                s.alert ? "text-red-500" : "text-[#0B0B0F]"
              }`}
            >
              {s.value}
            </div>
            <div className="text-xs text-[#A1A1AA] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table header */}
      <div className="px-4 py-2 bg-[#FAFAFA] border-y border-[#F4F4F5] grid grid-cols-3 text-xs text-[#A1A1AA] font-semibold uppercase tracking-wide">
        <span>Article</span>
        <span className="text-center">Qté</span>
        <span className="text-right">Statut</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#F4F4F5]">
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.07 }}
            className="px-4 py-2.5 grid grid-cols-3 items-center"
          >
            <span className="text-xs text-[#0B0B0F] truncate pr-2">{item.name}</span>
            <span className="text-xs font-semibold text-[#52525B] text-center">
              {item.qty}
            </span>
            <div className="flex justify-end">
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  item.status === "normal"
                    ? "bg-emerald-100 text-emerald-700"
                    : item.status === "low"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {item.status === "normal"
                  ? "Normal"
                  : item.status === "low"
                  ? "Faible"
                  : "Rupture"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Alert bar */}
      <div className="px-4 py-2.5 bg-red-50 border-t border-red-100 flex items-center gap-2">
        <Bell size={12} className="text-red-500 shrink-0" />
        <span className="text-xs text-red-700 font-medium">
          Réapprovisionnement recommandé pour 3 articles
        </span>
      </div>
    </div>
  );
}

// ─── Mock UI — Pressing ───────────────────────────────────────────────────────

function PressingMockup() {
  const orders = [
    { id: "082", client: "Kofi Asante", status: "Prêt", color: "emerald" },
    { id: "083", client: "Amina Sow", status: "En cours", color: "blue" },
    { id: "084", client: "Kwame Boateng", status: "Reçu", color: "gray" },
    { id: "085", client: "Fatoumata D.", status: "Prêt", color: "emerald" },
    { id: "086", client: "Seun Adeyemi", status: "En cours", color: "blue" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E4E4E7] shadow-2xl shadow-blue-100/40 overflow-hidden">
      {/* Window chrome */}
      <div className="px-4 py-3 border-b border-[#F4F4F5] bg-[#FAFAFA] flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-xs text-[#A1A1AA] mx-auto">ILOSIWAJU — Pressing</span>
      </div>

      {/* Kanban summary */}
      <div className="grid grid-cols-3 gap-2 p-3 bg-[#FAFAFA] border-b border-[#F4F4F5]">
        {[
          { label: "Reçu", count: 2, textColor: "text-[#71717A]", bgColor: "bg-[#F4F4F5]" },
          { label: "En cours", count: 5, textColor: "text-blue-700", bgColor: "bg-blue-50" },
          { label: "Prêt", count: 4, textColor: "text-emerald-700", bgColor: "bg-emerald-50" },
        ].map((col) => (
          <div key={col.label} className={`${col.bgColor} rounded-lg px-2 py-2 text-center`}>
            <div className={`text-2xl font-black ${col.textColor}`}>{col.count}</div>
            <div className="text-xs text-[#71717A]">{col.label}</div>
          </div>
        ))}
      </div>

      {/* Table header */}
      <div className="px-4 py-2 bg-[#FAFAFA] border-b border-[#F4F4F5] grid grid-cols-3 text-xs text-[#A1A1AA] font-semibold uppercase tracking-wide">
        <span>N° CMD</span>
        <span>Client</span>
        <span className="text-right">Statut</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#F4F4F5]">
        {orders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.07 }}
            className="px-4 py-2.5 grid grid-cols-3 items-center"
          >
            <span className="text-xs font-mono text-[#A1A1AA]">#{order.id}</span>
            <span className="text-xs font-medium text-[#0B0B0F] truncate">{order.client}</span>
            <div className="flex justify-end">
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  order.color === "emerald"
                    ? "bg-emerald-100 text-emerald-700"
                    : order.color === "blue"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-[#F4F4F5] text-[#71717A]"
                }`}
              >
                {order.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* SMS bar */}
      <div className="px-4 py-2.5 bg-emerald-50 border-t border-emerald-100 flex items-center gap-2">
        <MessageSquare size={12} className="text-emerald-500 shrink-0" />
        <span className="text-xs text-emerald-700 font-medium">
          2 SMS envoyés — clients notifiés automatiquement
        </span>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SolutionsPage() {
  return (
    <main>
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="pt-36 pb-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(124,58,237,0.06),transparent)] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A] text-sm mb-6 shadow-sm">
              <Sparkles size={13} className="text-violet-500" />
              Nos solutions
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-[#0B0B0F] mb-5 leading-tight">
              Des outils taillés
              <br />
              <span className="text-gradient-accent">pour votre métier</span>
            </h1>
            <p className="text-[#71717A] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Des produits SaaS conçus spécifiquement pour les réalités opérationnelles
              des entrepreneurs africains. Simples, puissants, accessibles partout.
            </p>
          </motion.div>

          {/* Quick nav pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {[
              {
                label: "Gestion des stocks",
                href: "#gestion-stocks",
                Icon: Package,
                style: "border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100",
              },
              {
                label: "Gestion pressing",
                href: "#gestion-pressing",
                Icon: Shirt,
                style: "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100",
              },
              {
                label: "Bientôt disponible",
                href: "#bientot",
                Icon: BarChart3,
                style: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
              },
            ].map(({ label, href, Icon, style }) => (
              <a
                key={href}
                href={href}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 ${style}`}
              >
                <Icon size={15} />
                {label}
                <ChevronRight size={13} className="opacity-50" />
              </a>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
      </section>

      {/* ── Gestion des stocks ────────────────────────────────────────────── */}
      <section
        id="gestion-stocks"
        className="relative py-28 bg-[#FAFAFA] overflow-hidden scroll-mt-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_0%_50%,rgba(124,58,237,0.04),transparent)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-200 bg-violet-50 text-violet-700 text-xs font-semibold mb-4">
              <Package size={12} />
              Solution 01
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] mb-4">
              Gestion des stocks
            </h2>
            <p className="text-[#71717A] text-lg max-w-xl leading-relaxed">
              Gardez le contrôle total de votre inventaire, réduisez les pertes
              et ne manquez plus jamais d'un produit essentiel.
            </p>
          </motion.div>

          {/* 2-col: features + mockup */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-14">
            {/* Feature rows */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="space-y-3"
            >
              {stocksFeatures.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[#E4E4E7] hover:border-violet-200 hover:shadow-md transition-all duration-200 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-100 flex items-center justify-center shrink-0 group-hover:bg-violet-200 transition-colors">
                      <Icon size={16} className="text-violet-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0B0B0F] mb-1">{f.title}</h4>
                      <p className="text-xs text-[#71717A] leading-relaxed">{f.description}</p>
                    </div>
                  </motion.div>
                );
              })}

              <div className="flex items-center gap-3 pt-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white text-sm font-semibold shadow-lg shadow-violet-500/20 hover:opacity-90 transition-opacity"
                >
                  Démarrer gratuitement
                  <ArrowRight size={15} />
                </a>
                <a
                  href="/#pricing"
                  className="text-sm text-[#71717A] hover:text-[#0B0B0F] transition-colors underline underline-offset-4"
                >
                  Voir les tarifs
                </a>
              </div>
            </motion.div>

            {/* Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <StocksMockup />
            </motion.div>
          </div>

          {/* Target users */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="text-sm text-[#A1A1AA] font-medium">Idéal pour :</span>
            {[
              "Boutiques de vêtements",
              "Épiceries & supérettes",
              "Grossistes",
              "Pharmacies",
              "Quincailleries",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full border border-[#E4E4E7] bg-white text-[#52525B] font-medium"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
      </section>

      {/* ── Gestion pressing ──────────────────────────────────────────────── */}
      <section
        id="gestion-pressing"
        className="relative py-28 bg-white overflow-hidden scroll-mt-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_100%_50%,rgba(59,130,246,0.04),transparent)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          {/* Section header — right-aligned for visual variety */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="text-right mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs font-semibold mb-4">
              <Shirt size={12} />
              Solution 02
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] mb-4">
              Gestion pressing
            </h2>
            <p className="text-[#71717A] text-lg max-w-xl leading-relaxed ml-auto">
              Gérez votre pressing ou blanchisserie de A à Z : commandes, clients,
              livraisons et facturation depuis un seul endroit.
            </p>
          </motion.div>

          {/* 2-col: mockup + features (reversed) */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-14">
            {/* Mockup */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
            >
              <PressingMockup />
            </motion.div>

            {/* Feature rows */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-3"
            >
              {pressingFeatures.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] hover:border-blue-200 hover:shadow-md hover:bg-white transition-all duration-200 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 group-hover:bg-blue-200 transition-colors">
                      <Icon size={16} className="text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0B0B0F] mb-1">{f.title}</h4>
                      <p className="text-xs text-[#71717A] leading-relaxed">{f.description}</p>
                    </div>
                  </motion.div>
                );
              })}

              <div className="flex items-center gap-3 pt-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity"
                >
                  Démarrer gratuitement
                  <ArrowRight size={15} />
                </a>
                <a
                  href="/#pricing"
                  className="text-sm text-[#71717A] hover:text-[#0B0B0F] transition-colors underline underline-offset-4"
                >
                  Voir les tarifs
                </a>
              </div>
            </motion.div>
          </div>

          {/* Target users */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3 justify-end"
          >
            <span className="text-sm text-[#A1A1AA] font-medium">Idéal pour :</span>
            {[
              "Pressings & blanchisseries",
              "Services de livraison",
              "Hôtels & résidences",
              "Teintureries",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B] font-medium"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
      </section>

      {/* ── Coming Soon ───────────────────────────────────────────────────── */}
      <section
        id="bientot"
        className="relative py-28 bg-[#FAFAFA] overflow-hidden scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-white text-[#71717A] text-sm mb-5 shadow-sm">
              <Sparkles size={13} className="text-emerald-500" />
              En développement
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] mb-5">
              La suite arrive
              <br />
              <span className="text-gradient-accent">très bientôt</span>
            </h2>
            <p className="text-[#71717A] text-lg max-w-xl mx-auto">
              Nous développons d'autres outils puissants pour couvrir tous vos besoins métier.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {comingSoon.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative bg-white rounded-2xl p-7 border border-[#E4E4E7] hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="absolute top-4 right-4">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#A1A1AA] font-medium">
                      Bientôt
                    </span>
                  </div>

                  <div
                    className={`w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center mb-5`}
                  >
                    <Icon size={20} className={item.color} />
                  </div>

                  <h3 className="text-xl font-bold text-[#0B0B0F] mb-3">{item.title}</h3>
                  <p className="text-sm text-[#71717A] leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-md bg-[#F4F4F5] border border-[#E4E4E7] text-[#71717A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-12"
          >
            <p className="text-sm text-[#71717A] mb-4">
              Soyez les premiers informés du lancement de nos nouveaux outils
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#E4E4E7] bg-white text-sm font-medium text-[#0B0B0F] hover:bg-[#F4F4F5] transition-colors shadow-sm"
            >
              Être notifié du lancement
              <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
