import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ILOSIWAJU — La plateforme SaaS tout-en-un pour votre entreprise",
  description:
    "Gérez votre inventaire, vos opérations de pressing et vos processus métier avec notre marketplace SaaS premium. Conçu pour les entreprises en croissance.",
  keywords: ["SaaS", "gestion de stock", "gestion pressing", "outils métier"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#0B0B0F] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
