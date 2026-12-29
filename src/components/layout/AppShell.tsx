import { Cabecalho } from "./Cabecalho";
import { MenuLateral } from "./MenuLateral";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh lg:pl-60">
      <MenuLateral />
      <Cabecalho />
      <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-8">{children}</main>
    </div>
  );
}
