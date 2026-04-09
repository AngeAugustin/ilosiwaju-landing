"use client";

import { Twitter, Github, Linkedin } from "lucide-react";

type LinkItem = string | { label: string; href: string };

const links: Record<string, LinkItem[]> = {
  Produit: [
    { label: "Gestion des stocks", href: "/solutions#gestion-stocks" },
    { label: "Gestion pressing", href: "/solutions#gestion-pressing" },
    { label: "Tarifs", href: "/#pricing" },
    { label: "Nouveautés", href: "/solutions#bientot" },
  ],
  Entreprise: ["À propos", "Blog", "Carrières", { label: "Contact", href: "/contact" }],
  Légal: ["Confidentialité", "CGU", "Cookies"],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Marque */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center shadow-md shadow-violet-500/20">
                <span className="text-white font-bold text-sm">I</span>
              </div>
              <span className="font-bold text-[#0B0B0F]">ILOSIWAJU</span>
            </div>
            <p className="text-sm text-[#71717A] leading-relaxed mb-5">
              Des outils SaaS premium conçus pour les entrepreneurs des marchés émergents.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] hover:bg-[#F4F4F5] flex items-center justify-center text-[#71717A] hover:text-[#0B0B0F] transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Colonnes de liens */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-[#0B0B0F] mb-4">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => {
                  const label = typeof item === "string" ? item : item.label;
                  const href = typeof item === "string" ? "#" : item.href;
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-[#71717A] hover:text-[#0B0B0F] transition-colors"
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bas de page */}
        <div className="pt-8 border-t border-[#F4F4F5] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#A1A1AA]">
            © {new Date().getFullYear()} ILOSIWAJU. Tous droits réservés.
          </p>
          <p className="text-xs text-[#A1A1AA]">
            Conçu pour les entrepreneurs d'Afrique
          </p>
        </div>
      </div>
    </footer>
  );
}
