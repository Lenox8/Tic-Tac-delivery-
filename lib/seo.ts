import type { Metadata } from "next";

// Define NEXT_PUBLIC_SITE_URL no .env.local e na Vercel (ex.: https://tictacdelivery.co.mz).
// Enquanto não houver domínio, usa o endereço .vercel.app do projecto.
export const SITE_URL = (
  "https://tictacdelivery.vercel.app"
).replace(/\/$/, "");

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tic-Tac Delivery | Entregas rápidas na Matola e arredores",
    template: "%s | Tic-Tac Delivery",
  },
  description:
    "Precisa de enviar ou receber algo na Matola? Entregas de encomendas, compras, documentos e recolhas em lojas, com rapidez e segurança. Peça o preço pelo WhatsApp.",
  applicationName: "Tic-Tac Delivery",
  authors: [{ name: "Tic-Tac Delivery" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tic-Tac Delivery | Entregamos até si, num Tic-Tac",
    description:
      "Serviço de entregas rápidas e seguras na Matola e arredores: encomendas, documentos e compras.",
    url: "/",
    siteName: "Tic-Tac Delivery",
    locale: "pt_MZ",
    type: "website",
    // A imagem vem automaticamente de app/opengraph-image.tsx
  },
  robots: { index: true, follow: true },
  // Código de verificação do Search Console (método "Tag HTML", propriedade por prefixo de URL)
  verification: {
    google: 'P0M6F8vay_WttM17THihUyH8g909Nv0zkZyCIU3kFbk',
  },
};