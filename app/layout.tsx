import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "@/lib/seo";

// Configurar a fonte para o corpo do texto
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Configurar a fonte para os títulos e botões
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"], // Pesos médios e negritos fortes para dar impacto
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = siteMetadata

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-MZ" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
