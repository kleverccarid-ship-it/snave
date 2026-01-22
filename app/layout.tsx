import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { GlowBackground } from "@/components/glow-background";
import { cn } from "@/lib/cn";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const viewport = {
  themeColor: "#06b6d4",
};

export const metadata: Metadata = {
  title: "SNAVE CLOUD | Mejora Continua",
  description: "Portal de inteligencia artificial y agentes autónomos para la mejora continua.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body className={cn(
        inter.variable,
        outfit.variable,
        "min-h-screen bg-black font-sans text-white antialiased selection:bg-cyan-500/30 selection:text-cyan-100"
      )}>
        <GlowBackground />
        <main className="relative z-10 min-h-screen flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
