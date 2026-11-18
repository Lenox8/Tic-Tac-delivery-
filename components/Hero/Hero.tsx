import { Clock, MapPin, Phone, ShieldCheck, ThumbsUp, Zap } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/258845720307";
const PHONE_URL = "tel:+258845720307";

const highlights = [
  { icon: Zap, label: "Rápido" },
  { icon: ShieldCheck, label: "Seguro" },
  { icon: ThumbsUp, label: "Conveniente" },
];

const Hero = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-12 md:px-10 lg:py-20">
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-4 py-2 text-sm font-semibold text-black">
          <MapPin className="size-4" aria-hidden="true" />
          Na Matola e arredores
        </p>

        <h1 className="mt-6 text-5xl font-black italic leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Entregamos até si,{" "}
          <span className="text-[#FACC15]">num Tic-Tac.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
          Encomendas, documentos, compras e recolhas. Envie-nos mensagem,
          confirme o preço e levamos até à sua porta, com rapidez e segurança.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 gap-2 items-center justify-center rounded-full bg-[#FFD21F] px-8 py-3 text-lg font-bold text-black transition hover:bg-[#ffe066] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone />
            Faça já o seu pedido
          </a>
          <a
            href={PHONE_URL}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-3 text-lg font-bold text-white transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="size-5" aria-hidden="true" />
            +258 84 572 0307
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-base font-semibold">
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="size-5 text-[#FACC15]" aria-hidden="true" />
              {label}
            </li>
          ))}
          <li className="flex items-center gap-2 text-white/85">
            <Clock className="size-5 text-[#FACC15]" aria-hidden="true" />
            07:00 às 17:00
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Hero;