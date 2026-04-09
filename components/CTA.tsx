"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-28 bg-[#FAFAFA] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E4E4E7] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Fond sombre pour le contraste */}
          <div className="absolute inset-0 bg-[#0B0B0F]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(124,58,237,0.2),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_100%,rgba(59,130,246,0.12),transparent)]" />

          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />

          <div className="absolute top-0 left-0 w-40 h-40 bg-violet-500/10 rounded-br-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-500/10 rounded-tl-full blur-3xl" />

          {/* Contenu */}
          <div className="relative z-10 px-8 py-20 text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8"
            >
              <Sparkles size={13} />
              14 jours d'essai gratuit — sans carte bancaire
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight mb-6"
            >
              Prêt à développer
              <br />
              <span className="text-gradient-accent">votre entreprise ?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-[#A1A1AA] text-lg leading-relaxed mb-12 max-w-xl mx-auto"
            >
              Rejoignez des centaines de chefs d'entreprise qui gèrent déjà leurs
              opérations plus intelligemment avec ILOSIWAJU.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.a
                href="#"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center gap-2 px-10 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 via-violet-500 to-blue-500 shadow-2xl shadow-violet-500/30 overflow-hidden text-lg"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <span className="relative">Démarrer gratuitement</span>
                <ArrowRight size={18} className="relative group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <a
                href="#solutions"
                className="text-sm text-[#71717A] hover:text-white transition-colors underline underline-offset-4"
              >
                Voir toutes nos solutions
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
