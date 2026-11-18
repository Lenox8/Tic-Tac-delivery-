# Tic-Tac Delivery: Landing Page

Página oficial da **Tic-Tac Delivery**, serviço de estafeta na Matola e arredores (Moçambique). O objectivo é transformar a presença digital da marca num canal de vendas: o cliente escolhe o serviço, indica os bairros de recolha e entrega, e o pedido chega ao WhatsApp do Dércio já organizado, pronto para dar o preço e enviar a mota.

> Entregamos até si, num Tic-Tac.

---

## Índice

1. [Objectivos](#objectivos)
2. [Stack](#stack)
3. [Estrutura do projecto](#estrutura-do-projecto)
4. [Secções da página](#secções-da-página)
5. [Fluxo do pedido](#fluxo-do-pedido)
6. [Dados centralizados](#dados-centralizados)
7. [Identidade visual](#identidade-visual)
8. [Como correr o projecto](#como-correr-o-projecto)
9. [Como personalizar](#como-personalizar)
10. [Decisões a rever e pendências](#decisões-a-rever-e-pendências)

---

## Objectivos

- **Poupar tempo no atendimento:** o pedido chega com serviço, bairro de recolha e bairro de entrega, sem perguntas básicas no chat.
- **Filtrar pedidos fora da zona:** só os bairros atendidos podem ser escolhidos no simulador.
- **Captar lojas parceiras:** chamada dirigida a lojas da Matola, com foco em entregas diárias e receita mais previsível.
- **Dar credibilidade:** horário, contactos e área de cobertura visíveis, e um link único para redes sociais e estados do WhatsApp.
- **Facilitar urgências:** telefone com chamada directa em um toque.

## Stack

| Tecnologia | Uso |
| --- | --- |
| [Next.js](https://nextjs.org/) (App Router) | Framework e `next/image` para imagens |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem |
| [Tailwind CSS](https://tailwindcss.com/) | Estilos |
| [shadcn/ui](https://ui.shadcn.com/) | Componentes `card` e `combobox` |
| [lucide-react](https://lucide.dev/) | Ícones (sem emojis) |

## Estrutura do projecto

Estrutura sugerida (ajusta aos teus caminhos reais):

```
.
├── public/
│   ├── EstafetaMotoboy.webp      # foto de fundo do hero
│   └── logotipo.png              # logotipo da marca
├── src/
│   ├── app/
│   │   └── page.tsx              # monta as secções pela ordem abaixo
│   ├── components/
│   │   ├── Navbar/Navigation.tsx
│   │   ├── Hero/Bg.tsx           # fundo + overlay + navegação + hero
│   │   ├── Hero/Hero.tsx         # conteúdo do hero
│   │   ├── Pedido/PedidoRapido.tsx
│   │   ├── Servicos/ServicesSection.tsx   # versão escura (ou Servicos.tsx, versão clara)
│   │   ├── Parcerias/ParceriasLojas.tsx
│   │   ├── Cobertura/CoberturaContactos.tsx
│   │   ├── Footer/Footer.tsx
│   │   └── ui/                   # componentes shadcn (card, combobox)
│   └── lib/
│       └── cobertura.ts          # contactos, horário e bairros
└── README.md
```

Os imports usam o alias `@/` (por exemplo `@/lib/cobertura`). Confirma que o `tsconfig.json` o define.

## Secções da página

Ordem em `page.tsx`:

```tsx
<Bg />                  {/* Navegação + Hero */}
<PedidoRapido />
<ServicesSection />     {/* ou <Servicos /> */}
<ParceriasLojas />
<CoberturaContactos />
<Footer />
```

| # | Secção | Componente | Id | Objectivo |
| --- | --- | --- | --- | --- |
| 1 | Hero | `Bg`, `Hero`, `Navigation` | n/d | Captar atenção e levar ao pedido |
| 2 | Simulador rápido de pedido | `PedidoRapido` | `#pedido` | Entregar o pedido organizado ao Dércio |
| 3 | Catálogo de serviços | `ServicesSection` / `Servicos` | `#servicos` | Mostrar os 4 serviços, para uso pessoal e para negócios |
| 4 | Parcerias para lojas (B2B) | `ParceriasLojas` | `#parcerias` | Atrair lojas com entregas diárias |
| 5 | Cobertura e contactos | `CoberturaContactos` | `#area`, `#contacto` | Mostrar bairros, horário e contactos |
| 6 | Rodapé | `Footer` | n/d | Navegação final, contactos e CTA |

### Hero (`Bg`, `Hero`, `Navigation`)
Foto do estafeta a toda a largura com sobreposição escura para garantir leitura. Título, descrição, botão "Faça já o seu pedido" (WhatsApp), botão de chamada e destaques "Rápido, Seguro, Conveniente" com o horário.

### Pedido rápido (`PedidoRapido`)
Formulário com três campos, todos `Combobox` do shadcn: **serviço**, **bairro de recolha** e **bairro de entrega**. Valida os três campos e abre o WhatsApp com a mensagem pronta. Se o cliente pesquisar um bairro fora da lista, vê que está fora da zona e é convidado a ligar.

### Serviços (`ServicesSection`)
Quatro cards (shadcn `Card`) com ícone, descrição e etiquetas de público ("Pessoal", "Negócios"). Cada card tem o link "Pedir preço", que abre o WhatsApp com o nome do serviço. Existe também `Servicos.tsx`, uma versão clara com exemplos "Para si / Para o negócio". Usa só uma das duas.

### Parcerias para lojas (`ParceriasLojas`)
Painel amarelo com a proposta (entrega no mesmo dia, entregas diárias, contacto directo) e botão **"Quero ser Loja Parceira"**. Painel escuro com 3 passos e nota de horário.

### Cobertura e contactos (`CoberturaContactos`)
Lista de bairros atendidos, horário, bloco **"Urgente? Ligue directamente"** com número de chamada em um toque e botão de WhatsApp.

### Rodapé (`Footer`)
Faixa amarela com CTA, quatro colunas (marca, navegação, bairros, contactos) e barra final com direitos e localização.

## Fluxo do pedido

1. O cliente escolhe o serviço e os bairros em `PedidoRapido`.
2. Ao clicar em **"Consultar preço no WhatsApp"**, abre-se `wa.me` com esta mensagem:

```
Olá Dércio, gostaria de consultar o preço de uma entrega.

Serviço: Entrega de documentos
Bairro de recolha: Machava
Bairro de entrega: Liberdade

Obrigado!
```

3. O Dércio confirma o preço e envia a mota.

O botão "Quero ser Loja Parceira" segue a mesma ideia, com campos para nome da loja, bairro, produtos e volume diário aproximado.

## Dados centralizados

Tudo o que se repete vive em `src/lib/cobertura.ts`. Muda aqui e o site inteiro actualiza:

| Constante | Valor actual |
| --- | --- |
| `WHATSAPP_NUMBER` | `258845720307` |
| `PHONE_DISPLAY` / `PHONE_LINK` | `845 720 307` / `tel:+258845720307` |
| `HORARIO` | `07:00 às 17:00` |
| `ATENDENTE` | `Dércio` |
| `BAIRROS` | Fomento, Liberdade, Machava, Tchumene, Matola Rio |

## Identidade visual

| Função | Cor | Uso |
| --- | --- | --- |
| Primária | Amarelo `#FFD21F` | Destaques, botões principais, faixas |
| Contraste | Carvão `#111827` | Secções escuras, botões, rodapé |
| Texto e bordas | Preto `#111111` | Texto sobre amarelo, bordas dos cards |
| Apoio | Creme `#FFF6CC` | Fundos de cards e de secções |
| Acento | Vermelho `#E8262B` | Sublinhado do logotipo |

Tipografia: peso muito forte e itálico nos títulos, para ficar coerente com o logotipo. Ícones do `lucide-react`.

## Como correr o projecto

```bash
# 1. Instalar dependências
npm install

# 2. Instalar componentes shadcn usados
npx shadcn@latest add card combobox

# 3. Instalar ícones, se ainda não estiverem
npm install lucide-react

# 4. Colocar os ficheiros em public/
#    public/EstafetaMotoboy.webp
#    public/logotipo.png

# 5. Correr em desenvolvimento
npm run dev
```

Abre `http://localhost:3000`.

## Como personalizar

- **Mudar telefone, horário ou bairros:** editar `src/lib/cobertura.ts`.
- **Mudar a mensagem do pedido:** função `buildMessage` em `PedidoRapido.tsx`.
- **Mudar textos dos serviços:** array `services` em `ServicesSection.tsx`.
- **Mudar a mensagem de parceria:** constante `PARTNER_MESSAGE` em `ParceriasLojas.tsx`.
- **Mudar o fundo do hero:** substituir `public/EstafetaMotoboy.webp`.

## Decisões a rever e pendências

Pontos em que a implementação difere da proposta ou ainda está por fazer:

- **Amarelo da marca:** a proposta indica `#FACC15`. A página usa `#FFD21F`, tirado do logotipo e do flyer. Decidir qual fica como oficial.
- **Cor dos botões de acção:** a proposta pede verde WhatsApp `#16A34A` para os botões principais. A página usa amarelo e preto. Decidir se se mantém o verde só nos botões de WhatsApp.
- **Navegação:** a proposta sugere uma página sem menu complexo. A página tem uma barra com poucos links. Rever se se mantém.
- **Link `#como`:** a navegação aponta para `#como`, mas não existe uma secção "Como funciona" geral. Criar a secção ou retirar o link.
- **Meios de pagamento:** a proposta prevê mostrar M-Pesa, e-Mola e numerário, mas ainda não estão na página. Confirmar os meios aceites antes de publicar.
- **Preços:** não há valores na página. O preço é confirmado no WhatsApp. Se houver tabela por zona, pode mostrar-se estimativa no simulador.
- **Google (SEO):** falta configurar `metadata` (título, descrição, Open Graph) e testar a pesquisa por "entregas Matola". Acrescentar também `sitemap` e `robots`.
- **Redes sociais:** ainda não há links de Facebook ou Instagram. Acrescentar ao rodapé quando existirem.
- **Texto "entrega no mesmo dia":** confirmar com o Dércio a hora limite para pedidos.
- **Menu em telemóvel:** a navegação esconde os links em ecrãs pequenos. Considerar um menu móvel.
- **Teste real:** validar o formulário e as mensagens de WhatsApp em telemóveis Android e iPhone.

## Referência

Este projecto segue a *Proposta de Negócio & Plano de Execução Digital* da Tic-Tac Delivery (estrutura em 5 blocos: hero, simulador de pedido, catálogo de serviços, parcerias B2B e cobertura com contactos).