import { artistas } from "@/data/mock";

export function ArtistasDestaque() {
  return (
    <section>
      <h2 className="mb-3 font-semibold">Artistas em destaque</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {artistas.map((a) => (
          <li key={a.id} className="group rounded-2xl border border-borda bg-painel p-5 transition hover:border-roxo/60">
            <div className="flex items-center gap-4">
              <div
                className="grid size-16 shrink-0 place-items-center rounded-full bg-[repeating-radial-gradient(circle,#050409_0_3px,#1d1930_3px_4px)] transition duration-700 group-hover:rotate-180"
                aria-hidden
              >
                <span className="grid size-7 place-items-center rounded-full bg-linear-to-br from-roxo to-azul text-xs font-bold text-fundo">
                  {a.nome.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="font-medium">{a.nome}</h3>
                <p className="text-xs text-suave">{a.genero}, {a.fas} fãs</p>
              </div>
            </div>
            <label className="mt-4 block text-xs text-suave">
              Popularidade: {a.popularidade}%
              <progress
                value={a.popularidade}
                max={100}
                className="mt-1 block h-1.5 w-full appearance-none overflow-hidden rounded-full [&::-moz-progress-bar]:bg-azul [&::-webkit-progress-bar]:bg-borda [&::-webkit-progress-value]:bg-azul"
              />
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
