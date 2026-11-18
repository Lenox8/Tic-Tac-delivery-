import {
  ArrowRight,
  Check,
  MessageCircle,
  Repeat,
  Store,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const WHATSAPP_NUMBER = "258845720307";
const ATENDENTE = "Dércio";

const PARTNER_MESSAGE = [
  `Olá ${ATENDENTE}, tenho uma loja e quero ser Loja Parceira da Tic-Tac Delivery.`,
  "",
  "Nome da loja: ",
  "Bairro: ",
  "O que vendo: ",
  "Entregas por dia (aproximado): ",
].join("\n");

const PARTNER_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  PARTNER_MESSAGE,
)}`;

type Benefit = { icon: LucideIcon; title: string; text: string };

const BENEFITS: Benefit[] = [
  {
    icon: Zap,
    title: "Entregas no mesmo dia",
    text: "Recolhemos na sua loja e entregamos ao cliente no próprio dia, dentro do nosso horário.",
  },
  {
    icon: Repeat,
    title: "Feito para entregas diárias",
    text: "Tenha um estafeta de confiança todos os dias, sem montar equipa própria.",
  },
  {
    icon: MessageCircle,
    title: "Contacto direto",
    text: "Combine tudo no WhatsApp, sem formulários nem burocracia.",
  },
];

const STEPS = [
  "A sua loja avisa-nos pelo WhatsApp.",
  "Recolhemos o produto no seu estabelecimento.",
  "Entregamos ao seu cliente.",
];

const ParceriasLojas = () => {
  return (
    <section
      id="parcerias"
      aria-labelledby="parcerias-titulo"
      className="bg-[#F8FAFC] px-6 py-16 text-black md:px-10 md:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl overflow-hidden rounded-3xl border-2 border-black/35 lg:grid-cols-[1.25fr_1fr]">
        {/* Lado amarelo: proposta */}
        <div className="bg-[#FACC15] p-8 sm:p-12">
          <p className="inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-1.5 text-sm font-bold text-[#FFD21F]">
            <Store className="size-4" aria-hidden="true" />
            Para lojas da Matola
          </p>

          <h2
            id="parcerias-titulo"
            className="mt-5 text-4xl font-black italic leading-[1.05] sm:text-5xl"
          >
            Venda mais. Nós tratamos da entrega no mesmo dia.
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Tem uma loja online ou física? Seja Loja Parceira e entregue aos
            seus clientes todos os dias, com um serviço em que pode contar.
          </p>

          <ul className="mt-8 space-y-5">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#111827] text-[#FACC15]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-black">{title}</h3>
                  <p className="mt-1 leading-relaxed text-black/80">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href={PARTNER_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#111827] px-8 py-3 text-lg font-bold text-[#FFD21F] transition "
          >
            Quero ser Loja Parceira
            <ArrowRight className="size-5" aria-hidden="true" />
          </a>
        </div>

        {/* Lado escuro: como funciona */}
        <div className="flex flex-col justify-center bg-[#111827] p-8 text-white sm:p-12">
          <p className="text-sm font-bold uppercase tracking-widest text-[#FFD21F]">
            Como funciona
          </p>

          <ol className="mt-6 space-y-6">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FACC15] font-black text-black">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-lg leading-snug">{step}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-white/20 bg-white/5 p-5">
            <Check
              className="mt-0.5 size-5 shrink-0 text-[#FACC15]"
              aria-hidden="true"
            />
            <p className="leading-relaxed text-gray-200">
              Pedidos feitos dentro do horário, das 07:00 às 17:00, para
              entrega no mesmo dia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParceriasLojas;