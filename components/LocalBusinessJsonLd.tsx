import { BAIRROS, HORARIO } from "@/lib/Cobertura";
import { SITE_URL } from "@/lib/seo";

// CONFIRMAR com o Dércio: dias em que atende. O guia assume segunda a sábado.
const DIAS_ATENDIMENTO = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const [OPENS, CLOSES] = HORARIO.split(" às ");

const LocalBusinessJsonLd = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#negocio`,
    name: "Tic-Tac Delivery",
    description:
      "Serviço de estafeta na Matola: entrega de encomendas, compras e recolhas, documentos e recolha e entrega em lojas.",
    url: SITE_URL,
    image: `${SITE_URL}/logotipo.png`,
    telephone: "+258845720307",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Matola",
      addressCountry: "MZ",
    },
    areaServed: BAIRROS.map((b) => ({
      "@type": "Place",
      name: `${b}, Matola`,
    })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DIAS_ATENDIMENTO,
      opens: OPENS,
      closes: CLOSES,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+258845720307",
      contactType: "customer service",
      availableLanguage: "pt",
    },
  };

  return (
    <script
      type="application/ld+json"
      // Escapar "<" evita que o conteúdo feche a tag <script>
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default LocalBusinessJsonLd;