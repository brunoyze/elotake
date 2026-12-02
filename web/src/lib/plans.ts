// Planos e preços (docs/PLANO_DE_PRODUTO.md, seção 8). A cobrança entra com o Stripe.

export type PlanId = "gratis" | "criador" | "pro" | "agencia";

export type Plan = {
  id: PlanId;
  nome: string;
  preco: number;
  para: string;
  minutos: number | null;
  destaque?: boolean;
  inclui: string[];
};

export const PLANS: Plan[] = [
  {
    id: "gratis",
    nome: "Grátis",
    preco: 0,
    para: "Para experimentar",
    minutos: null,
    inclui: ["3 vídeos por mês", "Até 2 minutos por vídeo", "Todos os formatos", "Com marca d'água"],
  },
  {
    id: "criador",
    nome: "Criador",
    preco: 59,
    para: "Criadores e profissionais",
    minutos: 60,
    inclui: ["60 min de vídeo bruto por mês", "1 estilo salvo", "Legendas, zoom e áudio tratado", "Sem marca d'água"],
  },
  {
    id: "pro",
    nome: "Pro",
    preco: 149,
    para: "Quem vende com anúncio",
    minutos: 200,
    destaque: true,
    inclui: ["200 min por mês", "3 estilos salvos", "Variações de anúncio", "Fila prioritária"],
  },
  {
    id: "agencia",
    nome: "Agência",
    preco: 449,
    para: "Social medias e agências",
    minutos: 800,
    inclui: ["800 min por mês", "Um estilo por cliente", "Time com várias pessoas", "Acesso à API"],
  },
];

export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
