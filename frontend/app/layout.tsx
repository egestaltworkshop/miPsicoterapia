import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.publicUrl),
  title: `Recuperar tu voz después del control | ${siteConfig.businessName}`,
  description:
    `Psicoterapia humanista gestáltica para personas afectadas por sectas, grupos coercitivos o relaciones de alta demanda en ${siteConfig.city}. Puedes explorar sin dejar datos personales.`,
  keywords: [
    `psicoterapia sectas ${siteConfig.city}`,
    `ayuda víctimas sectas ${siteConfig.city}`,
    `terapia supervivientes sectas ${siteConfig.city}`,
    `psicólogo sectas ${siteConfig.city}`,
    "apoyo psicológico manipulación coercitiva",
    "trauma sectario",
    "psicoterapia humanista gestáltica",
    `terapia online sectas ${siteConfig.province}`
  ],
  openGraph: {
    title: `Recuperar tu voz después del control | ${siteConfig.businessName}`,
    description:
      "Una experiencia de orientación psicoterapéutica con baja exposición de datos, ritmo y cuidado.",
    url: siteConfig.publicUrl,
    siteName: siteConfig.businessName,
    locale: "es_ES",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
