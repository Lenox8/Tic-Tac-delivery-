// Fonte única de dados de contacto e cobertura.
// Importado por PedidoRapido, CoberturaContactos e outras secções.

export const WHATSAPP_NUMBER = "258845720307"; // formato internacional, sem + nem espaços
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = "845 720 307";
export const PHONE_LINK = "tel:+258845720307";
export const ATENDENTE = "Dércio";
export const HORARIO = "07:00 às 17:00";

// Bairros atendidos. Qualquer bairro fora desta lista não pode ser pedido no simulador.
export const BAIRROS = [
  "Fomento",
  "Liberdade",
  "Machava",
  "Tchumene",
  "Matola Rio",
  "T3",
  "Khongolote",
  "Zona Verde",
  "Malhanpsene",
] as const;