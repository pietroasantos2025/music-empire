export type Artista = { id: string; nome: string; genero: string; talento: number; jeito: string; custo: number; salario: number; cor: string; pele: string };
export const ARTISTAS: Artista[] = [
  { id: "luna", nome: "Luna Vértice", genero: "Pop", talento: 72, jeito: "Perfeccionista", custo: 6000, salario: 220, cor: "#ec4899", pele: "#f1c7a5" },
  { id: "caio", nome: "Caio Neblina", genero: "Indie rock", talento: 60, jeito: "Tranquilo", custo: 4000, salario: 150, cor: "#22c55e", pele: "#d9a47c" },
  { id: "mira", nome: "MC Mirante", genero: "Rap", talento: 55, jeito: "Ousado", custo: 3000, salario: 120, cor: "#f59e0b", pele: "#8a5a3b" },
  { id: "bia", nome: "Bia Solar", genero: "MPB", talento: 80, jeito: "Sonhadora", custo: 9000, salario: 320, cor: "#38bdf8", pele: "#b9805a" },
  { id: "teo", nome: "Téo Pulso", genero: "Eletrônica", talento: 66, jeito: "Noturno", custo: 5000, salario: 180, cor: "#a855f7", pele: "#f4d3b8" },
  { id: "rosa", nome: "Rosa Brava", genero: "Sertanejo", talento: 88, jeito: "Exigente", custo: 14000, salario: 500, cor: "#ef4444", pele: "#c68e68" },
];

export type Musica = { titulo: string; artista: string; qualidade: number; lancada: boolean; dias: number };
export type Jogo = { gravadora: string; dinheiro: number; fas: number; reputacao: number; dia: number; estudio: number; expandida: boolean; contratados: string[]; musicas: Musica[]; shows: number; cansados: string[] };
export const novoJogo = (gravadora: string): Jogo => ({ gravadora, dinheiro: 25000, fas: 0, reputacao: 10, dia: 1, estudio: 1, expandida: false, contratados: [], musicas: [], shows: 0, cansados: [] });

export type Acao =
  | { tipo: "contratar" | "produzir" | "show"; id: string; cuidado?: boolean }
  | { tipo: "lancar"; indice: number }
  | { tipo: "demitir"; id: string }
  | { tipo: "melhorar" | "expandir" | "dia" | "freela" };

export const custoEstudio = (j: Jogo) => j.estudio * 7000;
export const CUSTO_EXPANSAO = 20000;
export const VALOR_FREELA = 900;
export const emCrise = (j: Jogo) => j.dinheiro < 0;
export const folha = (j: Jogo) => j.contratados.reduce((s, id) => s + (ARTISTAS.find((x) => x.id === id)?.salario ?? 0), 0);
export const salarioDoDia = (j: Jogo) => (emCrise(j) ? Math.round(folha(j) / 2) : folha(j));
export const rendaMusicas = (j: Jogo) => Math.round(j.musicas.filter((m) => m.lancada).reduce((s, m) => s + (m.qualidade * 6) / (1 + m.dias / 6), 0));
// Dia de trabalho de estúdio: meia folha e sem quebras, para o saldo sempre subir.
export const ganhoFreela = (j: Jogo) => VALOR_FREELA + rendaMusicas(j) - Math.round(folha(j) / 2);
// A folha trava a recuperação quando um dia normal perde mais do que um trabalho rende.
export const folhaTrava = (j: Jogo) => folha(j) - rendaMusicas(j) > ganhoFreela(j);
// Sem artistas, o trabalho vai até dar para contratar o mais barato; senão a partida travaria.
export const limiteFreela = (j: Jogo) => (j.contratados.length ? 1000 : Math.min(...ARTISTAS.map((a) => a.custo)));
export const podeFreelar = (j: Jogo) => j.dinheiro < limiteFreela(j);
const sorte = (n: number) => Math.floor(Math.random() * n);
const TITULOS = ["Céu de Vidro", "Meia-Noite", "Sinal Aberto", "Maré Alta", "Faísca", "Outro Lugar", "Neon", "Raiz"];

export function agir(j: Jogo, a: Acao): { jogo: Jogo; aviso: string } {
  const falha = (aviso: string) => ({ jogo: j, aviso });
  if (a.tipo === "demitir") {
    if (!j.contratados.includes(a.id)) return falha("Esse artista não está na gravadora.");
    return { jogo: { ...j, contratados: j.contratados.filter((x) => x !== a.id) }, aviso: `${ARTISTAS.find((x) => x.id === a.id)?.nome} saiu da gravadora, sem multa.` };
  }
  if (a.tipo === "dia" || a.tipo === "freela") {
    if (a.tipo === "freela" && !podeFreelar(j)) return falha(`Trabalho de estúdio disponível só com menos de $${limiteFreela(j)}.`);
    const freela = a.tipo === "freela" ? VALOR_FREELA : 0;
    const crise = emCrise(j);
    const salarios = freela ? Math.round(folha(j) / 2) : salarioDoDia(j);
    const lancadas = j.musicas.filter((m) => m.lancada);
    const renda = rendaMusicas(j);
    const eventos = [
      { txt: "Dia calmo na gravadora.", fas: 0, din: 0, rep: 0 },
      { txt: "Uma música viralizou!", fas: lancadas.length * 150, din: 0, rep: lancadas.length ? 2 : 0 },
      { txt: "Um equipamento queimou.", fas: 0, din: -600, rep: 0 },
      { txt: "A imprensa elogiou a gravadora.", fas: 40, din: 0, rep: 3 },
    ];
    const sorteado = eventos[sorte(eventos.length)];
    // Em crise ou em trabalho de estúdio não há quebra de equipamento.
    const e = (crise || freela) && sorteado.din < 0 ? eventos[0] : sorteado;
    const dinheiro = j.dinheiro + freela + renda - salarios + e.din;
    const divida = !freela && dinheiro < 0; // trabalho de estúdio não custa reputação
    return {
      jogo: { ...j, dia: j.dia + 1, dinheiro, fas: j.fas + e.fas, reputacao: Math.max(0, Math.min(100, j.reputacao + e.rep - (divida ? 3 : 0))), cansados: [], musicas: j.musicas.map((m) => (m.lancada ? { ...m, dias: m.dias + 1 } : m)) },
      aviso: `${freela ? `Trabalho de estúdio: +$${freela}. ` : ""}${e.txt} Renda $${renda}, salários $${salarios}.${divida ? " No vermelho, a reputação caiu." : ""}`,
    };
  }
  if (a.tipo === "melhorar" || a.tipo === "expandir") {
    const custo = a.tipo === "melhorar" ? custoEstudio(j) : CUSTO_EXPANSAO;
    if (a.tipo === "melhorar" && j.estudio >= 4) return falha("Estúdio no nível máximo.");
    if (a.tipo === "expandir" && (j.expandida || j.reputacao < 20)) return falha("Requer reputação 20 e só pode ser feito uma vez.");
    if (j.dinheiro < custo) return falha("Dinheiro insuficiente.");
    const jogo = { ...j, dinheiro: j.dinheiro - custo, ...(a.tipo === "melhorar" ? { estudio: j.estudio + 1 } : { expandida: true }) };
    return { jogo, aviso: a.tipo === "melhorar" ? "Estúdio melhorado!" : "Sala de ensaio construída! Shows rendem mais." };
  }
  if (a.tipo === "lancar") {
    const m = j.musicas[a.indice];
    if (!m || m.lancada) return falha("Música indisponível.");
    const fas = Math.round(m.qualidade * (3 + j.reputacao / 20)) + sorte(120);
    const rep = m.qualidade >= 70 ? 4 : m.qualidade >= 50 ? 2 : -1;
    return { jogo: { ...j, fas: j.fas + fas, reputacao: Math.max(0, Math.min(100, j.reputacao + rep)), musicas: j.musicas.map((x, i) => (i === a.indice ? { ...x, lancada: true } : x)) }, aviso: `“${m.titulo}” lançada: +${fas} fãs.` };
  }
  if (!("id" in a)) return falha("Ação inválida.");
  const { id } = a;
  const art = ARTISTAS.find((x) => x.id === id)!;
  if (a.tipo === "contratar") {
    if (j.contratados.includes(art.id)) return falha("Artista já contratado.");
    if (j.dinheiro < art.custo) return falha("Dinheiro insuficiente.");
    return { jogo: { ...j, dinheiro: j.dinheiro - art.custo, contratados: [...j.contratados, art.id] }, aviso: `${art.nome} entrou para a gravadora!` };
  }
  if (j.cansados.includes(art.id)) return falha(`${art.nome} precisa descansar. Avance o dia.`);
  const cansados = [...j.cansados, art.id];
  if (a.tipo === "produzir") {
    const custo = a.cuidado ? 2000 : 800;
    if (j.dinheiro < custo) return falha("Dinheiro insuficiente.");
    const qualidade = Math.min(100, Math.round(art.talento * 0.7 + j.estudio * 7 + (a.cuidado ? 12 : 0) + sorte(15) - 7));
    const titulo = `${TITULOS[sorte(TITULOS.length)]} ${j.musicas.length + 1}`;
    return { jogo: { ...j, cansados, dinheiro: j.dinheiro - custo, musicas: [...j.musicas, { titulo, artista: art.id, qualidade, lancada: false, dias: 0 }] }, aviso: `“${titulo}” gravada. Qualidade ${qualidade}.` };
  }
  if (j.fas < 200) return falha("Shows exigem pelo menos 200 fãs.");
  if (j.dinheiro < 1000) return falha("O show custa $1.000.");
  const publico = Math.round(Math.min(j.fas, 100 + art.talento * 8) * (0.5 + Math.random() * 0.5));
  const bilheteria = publico * (j.expandida ? 18 : 12);
  return { jogo: { ...j, cansados, shows: j.shows + 1, dinheiro: j.dinheiro - 1000 + bilheteria, fas: j.fas + Math.round(publico / 5), reputacao: Math.min(100, j.reputacao + 2) }, aviso: `Show: ${publico} pessoas, bilheteria $${bilheteria}.` };
}

export const missoes = (j: Jogo) => [
  { texto: "Contrate um artista", feita: j.contratados.length > 0 },
  { texto: "Lance uma música", feita: j.musicas.some((m) => m.lancada) },
  { texto: "Faça um show", feita: j.shows > 0 },
  { texto: "Expanda a sede", feita: j.expandida },
];
