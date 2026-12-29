import { atividades } from "@/data/mock";

export function Atividades() {
  return (
    <section className="h-full rounded-2xl border border-borda bg-painel p-5">
      <h2 className="font-semibold">Atividades recentes</h2>
      <ul className="mt-2 divide-y divide-borda">
        {atividades.map((a) => (
          <li key={a.id} className="py-3 text-sm">
            <p>{a.texto}</p>
            <p className="mt-1 text-xs text-suave">{a.quando}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
