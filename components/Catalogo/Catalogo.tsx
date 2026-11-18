import { ArrowRight, FileText, Package, ShoppingCart, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const WHATSAPP_NUMBER = "258845720307";
const ATENDENTE = "Dércio";

type Audience = "Pessoal" | "Negócios";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  audience: Audience[];
};

const services: Service[] = [
  {
    title: "Entrega de encomendas",
    description:
      "Envio rápido e seguro de pacotes, caixas e volumes para a Matola e arredores.",
    icon: Package,
    audience: ["Pessoal", "Negócios"],
  },
  {
    title: "Compras e recolhas",
    description:
      "Fazemos as suas compras e entregamos diretamente à sua porta.",
    icon: ShoppingCart,
    audience: ["Pessoal"],
  },
  {
    title: "Entrega de documentos",
    description:
      "Transporte cuidadoso de documentos importantes, contratos e processos.",
    icon: FileText,
    audience: ["Pessoal", "Negócios"],
  },
  {
    title: "Recolha e entrega em lojas",
    description:
      "Para lojas online e físicas: recolhemos o produto no seu estabelecimento e entregamos ao cliente.",
    icon: Store,
    audience: ["Negócios"],
  },
];

const buildWhatsAppLink = (title: string) => {
  const text = `Olá ${ATENDENTE}, gostaria de consultar o preço do serviço: ${title}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="bg-[#111827] px-6 py-16 text-white md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Cabeçalho */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2
            id="servicos-titulo"
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Nossos <span className="text-[#FFD21F]">serviços</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
            Resolvemos as necessidades do dia a dia e ajudamos o seu negócio a
            chegar aos clientes.
          </p>
        </div>

        {/* Grelha: 1 coluna no telemóvel, 2 a partir de tablet */}
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map(({ title, description, icon: Icon, audience }) => (
            <li key={title} className="flex">
              <Card className="group w-full border border-gray-700 bg-gray-800/80 text-white shadow-lg motion-safe:transition-colors motion-safe:duration-300">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">
                    <h3>{title}</h3>
                  </CardTitle>
                  <CardDescription className="pt-1 text-base leading-relaxed text-gray-300">
                    {description}
                  </CardDescription>
                  <CardAction>
                    <span className="flex size-12 items-center justify-center rounded-xl bg-[#FFD21F]/10 text-[#FACC15] motion-safe:transition-colors motion-safe:duration-300 group-hover:bg-[#FFD21F] group-hover:text-[#111827]">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                  </CardAction>
                </CardHeader>

                <CardContent className="flex-1">
                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label="Indicado para"
                  >
                    {audience.map((a) => (
                      <li
                        key={a}
                        className="rounded-full border border-gray-600 bg-gray-900 px-3 py-1 text-xs font-semibold text-gray-200"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="justify-between gap-4 border-t border-gray-700 pt-5">
                  <span className="text-sm text-gray-300">
                    Atendimento via WhatsApp
                  </span>
                  <a
                    href={buildWhatsAppLink(title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-[#FFD21F] underline-offset-4 hover:underline "
                  >
                    Pedir preço
                    <ArrowRight className="size-4" aria-hidden="true" />
                    <span className="sr-only"> de {title}</span>
                  </a>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ServicesSection;