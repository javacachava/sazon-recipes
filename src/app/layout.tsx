import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ConfigBanner } from "@/components/ConfigBanner";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sazón · Recetario de cocina casera",
    template: "%s · Sazón",
  },
  description:
    "Recetas caseras fáciles de seguir: desayunos, ensaladas, platos fuertes, sopas y postres. Construido con Next.js 16 (App Router) y Supabase.",
  keywords: ["recetas", "cocina", "Next.js", "Supabase", "App Router"],
  openGraph: {
    title: "Sazón · Recetario de cocina casera",
    description:
      "Recetas probadas, ingredientes fáciles de encontrar y pasos claros.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={fraunces.variable}>
      <body className="flex min-h-dvh flex-col antialiased">
        <ConfigBanner />
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:py-14">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
