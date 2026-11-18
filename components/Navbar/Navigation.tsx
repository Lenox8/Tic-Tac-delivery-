import Image from "next/image";
import logoTTC from "@/public/logotipo.png";

const WHATSAPP_URL = "https://wa.me/258845720307";

// const links = [
//   { href: "#servicos", label: "Serviços" },
//   { href: "#como", label: "Como funciona" },
//   { href: "#area", label: "Área de entrega" },
// ];

const Navigation = () => {
  return (
    <header className="relative z-20">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-10"
      >
        <a href="#" className="flex items-center" aria-label="Tic-Tac Delivery, início">
          <Image
            src={logoTTC}
            alt="Logotipo Tic-Tac Delivery"
            priority
            width={96}
            height={96}
            className="size-18 rounded-full object-cover drop-shadow-md "
          />
        </a>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-full bg-[#FFD21F] px-6 py-2 text-base font-bold text-black transition "
        >
          Contacte-nos
        </a>
      </nav>
    </header>
  );
};

export default Navigation;