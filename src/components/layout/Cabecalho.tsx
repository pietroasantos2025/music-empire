import { Disc3 } from "lucide-react";
import { jogador } from "@/data/mock";

export function Cabecalho() {
  return (
    <header className="flex items-center justify-between border-b border-borda px-4 py-3 sm:px-8">
      <div className="flex items-center gap-2 font-semibold">
        <Disc3 className="text-roxo" aria-hidden />
        Music Empire
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right text-sm sm:block">
          <p>{jogador.nome}</p>
          <p className="text-xs text-suave">{jogador.cargo}</p>
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-linear-to-br from-roxo to-azul text-sm font-bold text-fundo">
          {jogador.iniciais}
        </span>
      </div>
    </header>
  );
}
