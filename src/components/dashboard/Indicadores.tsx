import { Mic2, Star, Users, Wallet } from "lucide-react";
import { artistas, resumo } from "@/data/mock";

const itens = [
  { nome: "Dinheiro", valor: resumo.dinheiro.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }), icone: Wallet },
  { nome: "Fãs", valor: resumo.fas.toLocaleString("pt-BR"), icone: Users },
  { nome: "Reputação", valor: `${resumo.reputacao}/100`, icone: Star },
  { nome: "Artistas contratados", valor: String(artistas.length), icone: Mic2 },
];

export function Indicadores() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-borda bg-borda lg:grid-cols-4">
      {itens.map(({ nome, valor, icone: Icone }) => (
        <div key={nome} className="bg-painel p-4 sm:p-5">
          <dt className="flex items-center gap-2 text-xs text-suave">
            <Icone size={16} className="text-azul" aria-hidden />
            {nome}
          </dt>
          <dd className="mt-2 text-xl font-semibold tabular-nums sm:text-2xl">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
