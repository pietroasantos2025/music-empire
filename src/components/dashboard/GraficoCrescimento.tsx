import { crescimento } from "@/data/mock";

export function GraficoCrescimento() {
  const maximo = Math.max(...crescimento.map((p) => p.fas));
  return (
    <section className="h-full rounded-2xl border border-borda bg-painel p-5">
      <h2 className="font-semibold">Crescimento da gravadora</h2>
      <p className="text-xs text-suave">Total de fãs por mês</p>
      <ul className="mt-5 flex h-56 items-end gap-2 sm:gap-4">
        {crescimento.map(({ mes, fas }, i) => (
          <li key={mes} className="group flex h-full flex-1 flex-col items-center justify-end gap-2 text-xs">
            <span className="text-suave group-hover:text-white">{(fas / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil</span>
            <div
              className="barra w-full rounded-t-md bg-linear-to-t from-roxo to-azul opacity-80 transition group-hover:opacity-100 group-hover:shadow-[0_0_24px] group-hover:shadow-roxo/60"
              style={{ height: `${(fas / maximo) * 80}%`, animationDelay: `${i * 80}ms` }}
              aria-hidden
            />
            <span className="text-suave">{mes}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
