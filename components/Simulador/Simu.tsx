"use client";

import { useState } from "react";
import { ArrowRight, FastForward, MapPin, MessageCircle, Package } from "lucide-react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

// Número do WhatsApp que recebe os pedidos (formato internacional, sem + nem espaços)
const WHATSAPP_NUMBER = "258845720307";
const ATENDENTE = "Dércio";

const SERVICES = [
  "Entrega de encomendas",
  "Compras e recolhas",
  "Entrega de documentos",
  "Recolha e entrega em lojas",
];

// Última opção serve para bairros que não estão na lista.
const OUTRO = "Outro (indico no WhatsApp)";
const Bairros = [
  "Machava",
  "Fomento",
  "Liberdade",
  "Matola Gare",
  "Matola Rio",
  "Khongolote",
  "Malhampsene",
  "Tchumene",
  "T3",
  "Zona Verde",
  OUTRO,
] as const;

const buildMessage = (service: string, pickup: string, dropoff: string) =>
  [
    `Olá ${ATENDENTE}, gostaria de consultar o preço de uma entrega.`,
    "",
    `Serviço: ${service}`,
    `Bairro de recolha: ${pickup}`,
    `Bairro de entrega: ${dropoff}`,
    "",
    "Obrigado!",
  ].join("\n");

const PedidoRapido = () => {
  const [service, setService] = useState<string | null>(null);
  const [pickup, setPickup] = useState<string | null>(null);
  const [dropoff, setDropoff] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!service || !pickup || !dropoff) {
      setError("Escolha o serviço e os dois bairros.");
      return;
    }

    setError("");
    const text = encodeURIComponent(buildMessage(service, pickup, dropoff));
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      id="pedido"
      aria-labelledby="pedido-titulo"
      className="bg-[#FACC15] px-6 py-16 text-black md:px-10 md:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
            Pedido rápido <FastForward />
          </p>
          <h2
            id="pedido-titulo"
            className="mt-3 text-4xl font-black italic leading-tight sm:text-5xl"
          >
            Diga-nos o essencial. Nós tratamos do resto.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            Escolha o serviço e indique de onde sai e para onde vai. Enviamos
            tudo organizado para o WhatsApp e respondemos com o preço antes de
            confirmar.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border-4 bg-[#F8FAFC] p-6 shadow-md sm:p-8"
        >
          <div>
            <label
              htmlFor="servico"
              className="flex items-center gap-2 font-bold"
            >
              <Package className="size-5" aria-hidden="true" />
              Serviço
            </label>
            <div className="mt-2">
              <Combobox
                items={SERVICES}
                value={service}
                onValueChange={setService}
              >
                <ComboboxInput
                  id="servico"
                  placeholder="Escolha o serviço"
                  aria-invalid={Boolean(error) && !service}
                />
                <ComboboxContent>
                  <ComboboxEmpty>Serviço não encontrado.</ComboboxEmpty>
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="recolha"
              className="flex items-center gap-2 font-bold"
            >
              <MapPin className="size-5" aria-hidden="true" />
              Bairro de recolha
            </label>
            <div className="mt-2">
              <Combobox
                items={Bairros}
                value={pickup}
                onValueChange={setPickup}
              >
                <ComboboxInput
                  id="recolha"
                  placeholder="Escolha ou pesquise o bairro"
                  aria-invalid={Boolean(error) && !pickup}
                />
                <ComboboxContent>
                  <ComboboxEmpty>Bairro não encontrado.</ComboboxEmpty>
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="entrega"
              className="flex items-center gap-2 font-bold"
            >
              <MapPin className="size-5" aria-hidden="true" />
              Bairro de entrega
            </label>
            <div className="mt-2">
              <Combobox
                items={Bairros}
                value={dropoff}
                onValueChange={setDropoff}
              >
                <ComboboxInput
                  id="entrega"
                  placeholder="Escolha ou pesquise o bairro"
                  aria-invalid={Boolean(error) && !dropoff}
                />
                <ComboboxContent>
                  <ComboboxEmpty>Bairro não encontrado.</ComboboxEmpty>
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 font-semibold text-[#cc0e0e]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FACC15] px-6 py-3 text-lg font-bold text-[#111827] "
          >
            Consultar preço no WhatsApp
            <MessageCircle className="size-5 " aria-hidden="true" />
          </button>

          <p className="mt-3 text-center text-sm text-black/70">
            Processo rápido, fácil e seguro
          </p>
        </form>
      </div>
    </section>
  );
};

export default PedidoRapido;
