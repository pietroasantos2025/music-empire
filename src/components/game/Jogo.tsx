"use client";
import { useEffect, useState } from "react";
import { CalendarPlus, Hammer, Mic2, Music, Settings, Ticket } from "lucide-react";
import { ARTISTAS, CUSTO_EXPANSAO, VALOR_FREELA, agir, custoEstudio, emCrise, folha, folhaTrava, ganhoFreela, limiteFreela, rendaMusicas, missoes, podeFreelar, salarioDoDia, novoJogo, type Acao, type Jogo as Estado } from "@/game/jogo";
import { Mundo, type Painel } from "./Mundo";

const CHAVE = "music-empire-v1";
const icones = [["artistas", "Artistas", Mic2], ["estudio", "Estúdio", Music], ["construcao", "Construção", Hammer], ["shows", "Shows", Ticket]] as const;
const titulos: Record<Painel, string> = { artistas: "Artistas", estudio: "Estúdio", escritorio: "Escritório", construcao: "Construção", shows: "Shows", config: "Pausa e configurações" };

export function Jogo() {
  const [pronto, setPronto] = useState(false);
  const [jogo, setJogo] = useState<Estado | null>(null);
  const [painel, setPainel] = useState<Painel | null>(null);
  const [aviso, setAviso] = useState("");
  const [nome, setNome] = useState("");

  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? "null");
      if (salvo?.gravadora && Array.isArray(salvo.musicas)) setJogo(salvo);
    } catch {}
    setPronto(true);
  }, []);
  useEffect(() => {
    if (!pronto) return;
    try {
      if (jogo) localStorage.setItem(CHAVE, JSON.stringify(jogo));
      else localStorage.removeItem(CHAVE);
    } catch {}
  }, [jogo, pronto]);
  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 4500);
    return () => clearTimeout(t);
  }, [aviso]);

  if (!pronto) return <main className="grid h-dvh place-items-center">Carregando…</main>;
  if (!jogo)
    return (
      <main className="grid h-dvh place-items-center p-4">
        <form className="painel w-full max-w-sm space-y-4" onSubmit={(e) => { e.preventDefault(); if (nome.trim()) setJogo(novoJogo(nome.trim())); }}>
          <h1 className="text-3xl font-bold">Music Empire</h1>
          <label className="block text-sm">
            Nome da sua gravadora
            <input autoFocus required maxLength={28} value={nome} onChange={(e) => setNome(e.target.value)} className="mt-2 w-full rounded-lg bg-black/40 p-3" />
          </label>
          <button className="botao w-full p-3">Abrir gravadora</button>
        </form>
      </main>
    );

  const fazer = (a: Acao) => { const r = agir(jogo, a); setJogo(r.jogo); setAviso(r.aviso); };
  const meus = ARTISTAS.filter((a) => jogo.contratados.includes(a.id));
  const nomeDe = (id: string) => ARTISTAS.find((a) => a.id === id)?.nome;
  const semArtista = <p>Contrate um artista primeiro.</p>;
  const abertas = missoes(jogo).filter((m) => !m.feita);

  return (
    <main className="relative h-dvh overflow-hidden">
      <Mundo jogo={jogo} abrir={setPainel} />

      <div className="pointer-events-none absolute left-3 top-3 space-y-1">
        <p className="pilula font-bold">{jogo.gravadora} · Dia {jogo.dia}</p>
        <p className="pilula text-emerald-300">${jogo.dinheiro.toLocaleString("pt-BR")}</p>
      </div>
      <div className="absolute right-3 top-3 flex flex-col items-end gap-1">
        <p className="pilula">{jogo.fas.toLocaleString("pt-BR")} fãs</p>
        <p className="pilula">★ {jogo.reputacao} reputação</p>
        <button aria-label="Pausa e configurações" onClick={() => setPainel("config")} className="botao size-10"><Settings size={18} /></button>
      </div>
      <aside className="pilula pointer-events-none absolute bottom-24 left-3 max-w-52 rounded-xl text-xs">
        <b>Missão</b>
        <p>{abertas[0]?.texto ?? "Todas concluídas!"} ({4 - abertas.length}/4)</p>
      </aside>
      <nav aria-label="Ações" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3">
        {icones.map(([id, rotulo, Icone]) => (
          <button key={id} aria-label={rotulo} title={rotulo} onClick={() => setPainel(id)} className="botao size-14"><Icone /></button>
        ))}
        <button aria-label="Avançar um dia" title="Avançar um dia" onClick={() => fazer({ tipo: "dia" })} className="botao botao-dia size-14"><CalendarPlus /></button>
      </nav>
      {(emCrise(jogo) || podeFreelar(jogo)) && (
        <div className={`painel entra absolute left-3 top-24 max-h-[48dvh] w-60 space-y-2 overflow-y-auto text-xs ${emCrise(jogo) ? "!border-red-400" : "!border-amber-300"}`}>
          <p className="font-bold">{emCrise(jogo) ? "Modo de crise" : "Caixa baixo"}</p>
          {emCrise(jogo) && <p>Salários pela metade e sem quebra de equipamentos.</p>}
          <button onClick={() => fazer({ tipo: "freela" })} className="botao botao-dia w-full p-2">Trabalho de estúdio +${VALOR_FREELA} (1 dia)</button>
          <p>Cada trabalho soma ${ganhoFreela(jogo)} ao saldo, sem tirar reputação.</p>
          {folhaTrava(jogo) && (
            <p role="alert" className="font-bold text-amber-300">A folha salarial está impedindo a recuperação: fora da crise, um dia normal perde ${folha(jogo) - rendaMusicas(jogo)}, mais do que um trabalho rende. Demita artistas.</p>
          )}
          {meus.length > 0 && (
            <details key={String(folhaTrava(jogo))} open={folhaTrava(jogo)}>
              <summary className="cursor-pointer font-bold">Economia por demissão</summary>
              <ul className="mt-1 space-y-1">
                {[...meus].sort((a, b) => b.salario - a.salario).map((a) => (
                  <li key={a.id}>{a.nome}: ${a.salario}/dia (${a.salario / 2} em crise ou trabalho)</li>
                ))}
              </ul>
              <button onClick={() => setPainel("artistas")} className="botao mt-2 w-full p-2">Demitir artistas</button>
            </details>
          )}
        </div>
      )}
      {aviso && <p role="status" className="painel entra absolute left-1/2 top-60 z-10 w-max max-w-[90vw] -translate-x-1/2 text-sm">{aviso}</p>}

      {painel && (
        <section role="dialog" aria-label={titulos[painel]} className="painel entra absolute inset-x-3 bottom-24 max-h-[55dvh] space-y-3 overflow-y-auto text-sm sm:left-auto sm:right-16 sm:top-32 sm:w-80 sm:max-h-none">
          <header className="flex justify-between"><h2 className="text-lg font-bold">{titulos[painel]}</h2><button aria-label="Fechar" onClick={() => setPainel(null)} className="px-2">✕</button></header>

          {painel === "artistas" && ARTISTAS.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-2 border-t border-white/10 pt-2">
              <span><b style={{ color: a.cor }}>{a.nome}</b><br />{a.genero}, talento {a.talento}, {a.jeito.toLowerCase()}<br />Salário ${emCrise(jogo) ? `${a.salario / 2} (crise)` : a.salario}/dia{jogo.contratados.includes(a.id) && <><br />Demitir economiza ${emCrise(jogo) ? a.salario / 2 : a.salario}/dia</>}</span>
              {jogo.contratados.includes(a.id) ? (
                <details className="text-right"><summary className="cursor-pointer rounded-lg bg-red-700 px-3 py-2">Demitir</summary>
                  <button onClick={() => fazer({ tipo: "demitir", id: a.id })} className="botao mt-2 p-2">Confirmar</button>
                </details>
              ) : <button onClick={() => fazer({ tipo: "contratar", id: a.id })} className="botao p-2">${a.custo}</button>}
            </div>
          ))}

          {painel === "estudio" && (
            <>
              {!meus.length && semArtista}
              {meus.map((a) => (
                <div key={a.id} className="flex items-center gap-2"><b className="flex-1">{a.nome}</b>
                  <button onClick={() => fazer({ tipo: "produzir", id: a.id })} className="botao p-2">Gravar $800</button>
                  <button onClick={() => fazer({ tipo: "produzir", id: a.id, cuidado: true })} className="botao p-2">Caprichar $2.000</button>
                </div>
              ))}
              {jogo.musicas.map((m, i) => (
                <div key={i} className="flex items-center justify-between border-t border-white/10 pt-2">
                  <span><b>{m.titulo}</b><br />{nomeDe(m.artista)}, qualidade {m.qualidade}</span>
                  {m.lancada ? <span>Lançada</span> : <button onClick={() => fazer({ tipo: "lancar", indice: i })} className="botao p-2">Lançar</button>}
                </div>
              ))}
            </>
          )}

          {painel === "shows" && (
            <>
              <p>Custa $1.000 e exige 200 fãs.</p>
              {!meus.length && semArtista}
              {meus.map((a) => <button key={a.id} onClick={() => fazer({ tipo: "show", id: a.id })} className="botao w-full p-2">Show de {a.nome}</button>)}
            </>
          )}

          {painel === "construcao" && (
            <>
              <p>Estúdio nível {jogo.estudio} de 4</p>
              <button disabled={jogo.estudio >= 4} onClick={() => fazer({ tipo: "melhorar" })} className="botao w-full p-2">{jogo.estudio >= 4 ? "Nível máximo" : `Melhorar ($${custoEstudio(jogo)})`}</button>
              <p>Sala de ensaio: exige reputação 20.</p>
              <button disabled={jogo.expandida} onClick={() => fazer({ tipo: "expandir" })} className="botao w-full p-2">{jogo.expandida ? "Construída" : `Expandir ($${CUSTO_EXPANSAO})`}</button>
            </>
          )}

          {painel === "escritorio" && (
            <>
              <p>{meus.length} artistas, salários de ${salarioDoDia(jogo)} por dia.</p>
              <button disabled={!podeFreelar(jogo)} onClick={() => fazer({ tipo: "freela" })} className="botao w-full p-2">Trabalho de estúdio +${VALOR_FREELA} (1 dia)</button>
              {!podeFreelar(jogo) && <p>Liberado com menos de ${limiteFreela(jogo)}.</p>}
              <ul>{missoes(jogo).map((m) => <li key={m.texto}>{m.feita ? "✓" : "○"} {m.texto}</li>)}</ul>
            </>
          )}

          {painel === "config" && (
            <>
              <p>O jogo só avança quando você passa o dia. O progresso é salvo neste navegador.</p>
              <details><summary>Apagar partida</summary><button onClick={() => { setJogo(null); setPainel(null); setNome(""); }} className="botao mt-2 w-full p-2">Confirmar e recomeçar</button></details>
            </>
          )}
        </section>
      )}
    </main>
  );
}
