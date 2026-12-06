import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { company } from "@/lib/config";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description = "Perfuração de solo, estacas escavadas, tubulões e fundações profundas em Uberlândia – MG, com atendimento em todo o Brasil. Locação de perfuratriz. Atendimento 24 horas.";

export const metadata: Metadata = {
  metadataBase: new URL(company.site),
  title: "RSILVA Construtora | Perfuração de solo e fundações profundas em Uberlândia",
  description,
  keywords: ["perfuração de solo em Uberlândia", "empresa de perfuração de solo", "estacas escavadas em Uberlândia", "perfuração de brocas", "fundações profundas", "locação de perfuratriz"],
  openGraph: { title: "RSILVA Construtora", description, type: "website", locale: "pt_BR", images: ["/images/logo.png"] },
  icons: { icon: "/images/logo.png" }, // TODO: gerar favicon quadrado a partir do símbolo RS
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: company.name,
  legalName: "R M Serviços e Construção LTDA",
  telephone: "+55 34 99194-3933",
  url: company.site,
  address: { "@type": "PostalAddress", streetAddress: "Rua Padre Landell de Moura, 330 – Jardim Europa", addressLocality: "Uberlândia", addressRegion: "MG", postalCode: "38414-687", addressCountry: "BR" },
  openingHours: "Mo-Su 00:00-23:59",
  sameAs: [company.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${space.variable} ${inter.variable}`}>
      <body>
        {children}
        <WhatsAppFloat />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
