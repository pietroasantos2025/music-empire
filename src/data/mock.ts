import type { Artista, Atividade, PontoCrescimento } from "@/types";

export const jogador = { nome: "Jogador", cargo: "Dono da gravadora", iniciais: "JG" };

export const resumo = { dinheiro: 48500, fas: 12840, reputacao: 62 };

export const crescimento: PontoCrescimento[] = [
  { mes: "Jul", fas: 2100 },
  { mes: "Ago", fas: 3400 },
  { mes: "Set", fas: 5200 },
  { mes: "Out", fas: 6900 },
  { mes: "Nov", fas: 9700 },
  { mes: "Dez", fas: 12840 },
];

export const artistas: Artista[] = [
  { id: "luna", nome: "Luna Vértice", genero: "Pop eletrônico", popularidade: 74, fas: "6,2 mil" },
  { id: "caio", nome: "Caio Neblina", genero: "Indie rock", popularidade: 58, fas: "4,1 mil" },
  { id: "mira", nome: "MC Mirante", genero: "Rap", popularidade: 46, fas: "2,5 mil" },
];

export const atividades: Atividade[] = [
  { id: "1", texto: "Luna Vértice lançou o single “Céu de Vidro”.", quando: "Há 2 dias" },
  { id: "2", texto: "Caio Neblina fez um show em uma casa local.", quando: "Há 5 dias" },
  { id: "3", texto: "MC Mirante assinou com a gravadora.", quando: "Há 1 semana" },
  { id: "4", texto: "A reputação da gravadora subiu 4 pontos.", quando: "Há 2 semanas" },
];
