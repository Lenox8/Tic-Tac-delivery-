import Image from "next/image";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import logoTTC from "@/public/logotipo.png";
import {
  BAIRROS,
  HORARIO,
  PHONE_DISPLAY,
  PHONE_LINK,
  WHATSAPP_URL,
} from "@/lib/Cobertura";

const NAV_LINKS = [
  { href: "#pedido", label: "Pedido rápido" },
  { href: "#servicos", label: "Serviços" },
  { href: "#parcerias", label: "Lojas parceiras" },
  { href: "#area", label: "Área de entrega" },
  { href: "#contacto", label: "Contactos" },
];

const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-gray-300 transition hover:text-[#FFD21F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD21F]";

const Footer = () => {

  return (
    <footer className="bg-[#111827] text-white select-none" >
      {/* Colunas */}
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-14 md:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <a
            href="#"
            aria-label="Tic-Tac Delivery, início"
            className="inline-flex items-center gap-4"
          >
            <span className="flex size-16 items-center justify-center overflow-hidden rounded-full bg-white p-1">
              <Image
                src={logoTTC}
                alt="Logotipo Tic-Tac Delivery"
                className="size-full object-contain"
              />
            </span>
            <span className="text-2xl font-black italic leading-none">
              TIC-TAC
              <span className="mt-1 block text-lg text-[#FFD21F]">DELIVERY</span>
            </span>
          </a>
          <p className="mt-5 max-w-xs leading-relaxed text-gray-300">
            Encomendas, documentos, compras e recolhas na Matola. Entregamos até
            si, com rapidez e segurança.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD21F]">
            Navegação
          </h2>
          <ul className="mt-4">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD21F]">
            Onde entregamos
          </h2>
          <ul className="mt-4">
            {BAIRROS.map((bairro) => (
              <li
                key={bairro}
                className="flex min-h-11 items-center gap-2 text-gray-300"
              >
                <MapPin className="size-4 text-[#FFD21F]" aria-hidden="true" />
                {bairro}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD21F]">
            Contactos
          </h2>
          <ul className="mt-4">
            <li>
              <a href={PHONE_LINK} className={linkClass}>
                <Phone className="size-4 text-[#FFD21F]" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <MessageCircle
                  className="size-4 text-[#FFD21F]"
                  aria-hidden="true"
                />
                WhatsApp
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2 text-gray-300">
              <Clock className="size-4 text-[#FFD21F]" aria-hidden="true" />
              {HORARIO}
            </li>
          </ul>
        </div>
      </div>

      {/* Barra final */}
      <div className="border-t border-white/10 px-6 py-6 md:px-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 text-center text-sm text-gray-400 sm:flex-row sm:text-left">
          <p>© 2026 Tic-Tac Delivery. Todos os direitos reservados.</p>
          <a href="mailto:lenoxmucumbe14@gmail.com">Desenvolvido por Lenox Mucumbi </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;