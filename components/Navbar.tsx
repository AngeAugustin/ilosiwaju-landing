"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Solutions", href: "/solutions" },
  { label: "Fonctionnalités", href: "/#features" },
  { label: "Aperçu", href: "/#showcase" },
  { label: "Témoignages", href: "/#testimonials" },
  { label: "Tarifs", href: "/#pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-white/90 backdrop-blur-xl border-b border-black/[0.06] shadow-sm"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center shadow-md shadow-violet-500/20">
            <span className="text-white font-bold text-sm">I</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-[#0B0B0F]">
            ILOSIWAJU
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#52525B] hover:text-[#0B0B0F] transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-violet-500 to-blue-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm text-[#52525B] hover:text-[#0B0B0F] transition-colors px-4 py-2"
          >
            Connexion
          </a>
          <a
            href="#"
            className="text-sm font-medium px-5 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-500 text-white hover:opacity-90 transition-opacity shadow-md shadow-violet-500/20"
          >
            Essai gratuit
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#52525B] hover:text-[#0B0B0F] transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-black/[0.06]"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-[#52525B] hover:text-[#0B0B0F] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#"
                className="text-sm font-medium px-5 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-500 text-white text-center mt-2"
              >
                Essai gratuit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
