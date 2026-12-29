import { AppShell } from "@/components/layout/AppShell";
import { Indicadores } from "@/components/dashboard/Indicadores";
import { GraficoCrescimento } from "@/components/dashboard/GraficoCrescimento";
import { ArtistasDestaque } from "@/components/dashboard/ArtistasDestaque";
import { Atividades } from "@/components/dashboard/Atividades";
import { NovaAcao } from "@/components/dashboard/NovaAcao";

export default function Dashboard() {
  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">Visão Geral</h1>
          <p className="mt-1 text-sm text-suave">Sua gravadora nos últimos seis meses (dados fictícios).</p>
        </div>
        <NovaAcao />
      </div>
      <Indicadores />
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2"><GraficoCrescimento /></div>
        <Atividades />
      </div>
      <ArtistasDestaque />
    </AppShell>
  );
}
