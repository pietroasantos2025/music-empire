import Link from "next/link";
import { Building2, Disc3, LayoutDashboard, Mic2, Settings, Ticket } from "lucide-react";

const itens = [
  { nome: "Visão Geral", icone: LayoutDashboard, href: "/" },
  { nome: "Artistas", icone: Mic2 },
  { nome: "Lançamentos", icone: Disc3 },
  { nome: "Shows", icone: Ticket },
  { nome: "Gravadora", icone: Building2 },
  { nome: "Configurações", icone: Settings },
];

export function MenuLateral() {
  return (
    <nav
      aria-label="Menu principal"
      className="flex gap-1 overflow-x-auto border-b border-borda bg-painel p-2 lg:fixed lg:inset-y-0 lg:left-0 lg:w-60 lg:flex-col lg:border-r lg:border-b-0 lg:p-4"
    >
      {itens.map(({ nome, icone: Icone, href }) => {
        const base = "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm";
        return href ? (
          <Link key={nome} href={href} aria-current="page" className={`${base} bg-roxo/15 text-white shadow-[inset_0_0_0_1px] shadow-roxo/40`}>
            <Icone size={18} className="text-roxo" aria-hidden />
            {nome}
          </Link>
        ) : (
          <span key={nome} className={`${base} text-suave/60`}>
            <Icone size={18} aria-hidden />
            {nome}
            <span className="ml-auto text-[10px]">Em breve</span>
          </span>
        );
      })}
    </nav>
  );
}
