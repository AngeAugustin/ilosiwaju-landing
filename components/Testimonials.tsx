"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Kofi Mensah",
    role: "Gérant de commerce, Accra",
    avatar: "KM",
    avatarBg: "bg-violet-100 text-violet-700",
    rating: 5,
    quote:
      "Avant ILOSIWAJU, je gérais mon stock sur papier. Maintenant je reçois des alertes quand les articles baissent et mes rapports mensuels se génèrent automatiquement. Ça a tout changé.",
  },
  {
    name: "Ama Owusu",
    role: "Propriétaire pressing, Kumasi",
    avatar: "AO",
    avatarBg: "bg-blue-100 text-blue-700",
    rating: 5,
    quote:
      "Les clients adorent les SMS quand leurs vêtements sont prêts. Mon équipe travaille plus vite et j'ai arrêté de perdre des commandes. C'est exactement ce dont j'avais besoin.",
  },
  {
    name: "Kwame Asante",
    role: "Responsable multi-boutiques",
    avatar: "KA",
    avatarBg: "bg-emerald-100 text-emerald-700",
    rating: 5,
    quote:
      "Gérer 3 points de vente était un cauchemar. ILOSIWAJU centralise tout. Je vois tous mes stocks et ventes depuis mon téléphone en quelques secondes.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-violet-600 text-sm font-semibold uppercase tracking-widest mb-4">
            Témoignages
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0B0B0F] mb-5">
            La confiance des entrepreneurs
            <br />
            <span className="text-gradient-accent">à travers le continent</span>
          </h2>
        </motion.div>

        {/* Cartes */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-7 border border-[#E4E4E7] hover:border-[#D4D4D8] hover:shadow-xl transition-all duration-300 relative overflow-hidden group shadow-sm"
            >
              <Quote size={32} className="text-[#F4F4F5] absolute top-5 right-5 group-hover:text-[#E4E4E7] transition-colors" />

              {/* Étoiles */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={13} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Citation */}
              <p className="text-[#52525B] text-sm leading-relaxed mb-7">
                « {t.quote} »
              </p>

              {/* Auteur */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.avatarBg} flex items-center justify-center text-sm font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0B0B0F]">{t.name}</div>
                  <div className="text-xs text-[#A1A1AA]">{t.role}</div>
                </div>
              </div>

              <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-violet-300 to-blue-300 opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Chiffres clés */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-12 text-center"
        >
          {[
            { value: "500+", label: "Entreprises clientes" },
            { value: "4,9/5", label: "Note moyenne" },
            { value: "12 pays", label: "À travers l'Afrique" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-3xl font-black text-[#0B0B0F]">{stat.value}</span>
              <span className="text-xs text-[#A1A1AA] uppercase tracking-wide">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
