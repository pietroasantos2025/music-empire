"use client";

import { useRef } from "react";
import { Plus, X } from "lucide-react";

const planejadas = ["Contratar artista", "Produzir música", "Organizar show"];

export function NovaAcao() {
  const dialogo = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => dialogo.current?.showModal()}
        className="flex cursor-pointer items-center gap-2 rounded-xl bg-roxo px-4 py-2.5 text-sm font-semibold text-fundo transition hover:shadow-[0_0_28px] hover:shadow-roxo/60"
      >
        <Plus size={18} aria-hidden />
        Nova ação
      </button>
      <dialog
        ref={dialogo}
        aria-labelledby="titulo-acao"
        className="m-auto w-[min(92vw,24rem)] rounded-2xl border border-borda bg-painel p-5 text-white backdrop:bg-black/70"
      >
        <div className="flex items-center justify-between">
          <h2 id="titulo-acao" className="font-semibold">Ações em desenvolvimento</h2>
          <button type="button" onClick={() => dialogo.current?.close()} aria-label="Fechar" className="cursor-pointer rounded p-1 hover:bg-borda">
            <X size={18} />
          </button>
        </div>
        <p className="mt-2 text-sm text-suave">Estas opções chegam nas próximas etapas:</p>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm">
          {planejadas.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </dialog>
    </>
  );
}
