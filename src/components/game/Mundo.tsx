"use client";
import { useRef, useState, type ReactNode } from "react";
import { ARTISTAS, type Jogo } from "@/game/jogo";

export type Painel = "artistas" | "estudio" | "escritorio" | "construcao" | "shows" | "config";

const P = (x: number, y: number, z = 0) => `${(x - y) * 40},${(x + y) * 20 - z}`;
const face = (pts: string[], fill: string) => <polygon points={pts.join(" ")} fill={fill} stroke="#0b0820" strokeOpacity={0.35} />;

function Bloco({ x, y, w, d, h, z = 0, cor }: { x: number; y: number; w: number; d: number; h: number; z?: number; cor: string }) {
  const t = z + h;
  const esq = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, t), P(x, y + d, t)];
  const dir = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, t), P(x + w, y, t)];
  return (
    <g>
      {face(esq, cor)}
      <polygon points={esq.join(" ")} fill="#000" opacity={0.2} />
      {face(dir, cor)}
      <polygon points={dir.join(" ")} fill="#000" opacity={0.4} />
      {face([P(x, y, t), P(x + w, y, t), P(x + w, y + d, t), P(x, y + d, t)], cor)}
    </g>
  );
}

function Alvo({ nome, onClick, children }: { nome: string; onClick: () => void; children: ReactNode }) {
  return (
    <g role="button" tabIndex={0} aria-label={nome} onClick={onClick} onKeyDown={(e) => e.key === "Enter" && onClick()} className="alvo">
      <title>{nome}</title>
      {children}
    </g>
  );
}

function Pessoa({ x, y, cor, pele }: { x: number; y: number; cor: string; pele: string }) {
  const [px, py] = P(x, y).split(",").map(Number);
  return (
    <g transform={`translate(${px} ${py})`}>
      <ellipse rx={13} ry={6} fill="#000" opacity={0.3} />
      <g className="respira">
        <path d="M-7 0v-12h5v12zM2 0v-12h5v12z" fill="#1e1b3a" />
        <rect x={-10} y={-32} width={20} height={22} rx={8} fill={cor} />
        <circle cy={-41} r={10} fill={pele} />
        <path d="M-11 -42a11 11 0 0 1 22 0q-11-8-22 0" fill="#24132e" />
        <path d="M-4 -40h1M4 -40h1" stroke="#111" strokeWidth={2.5} strokeLinecap="round" />
      </g>
    </g>
  );
}

const sala = (x: number, y: number, w: number, d: number, cor: string, nome: string) => (
  <g key={nome}>
    {face([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], cor)}
    {Array.from({ length: w - 1 }, (_, i) => <path key={i} d={`M${P(x + i + 1, y)} L${P(x + i + 1, y + d)}`} stroke="#fff" opacity={0.1} />)}
    <text transform={`translate(${P(x + 0.4, y + d - 0.25)}) matrix(.89 .45 -.89 .45 0 0)`} fill="#fff" opacity={0.65} fontSize={17} fontWeight={700}>{nome}</text>
  </g>
);

export function Mundo({ jogo, abrir }: { jogo: Jogo; abrir: (p: Painel) => void }) {
  const [cam, setCam] = useState({ x: 0, y: 0, z: 1 });
  const dedos = useRef(new Map<number, { x: number; y: number }>());
  const andou = useRef(0);
  const svg = useRef<SVGSVGElement>(null);
  const limitar = (c: typeof cam) => ({ z: Math.min(3, Math.max(0.6, c.z)), x: Math.max(-500, Math.min(500, c.x)), y: Math.max(-350, Math.min(350, c.y)) });
  const zoom = (f: number) => setCam((c) => limitar({ ...c, z: c.z * f }));

  function mover(e: React.PointerEvent) {
    const antes = dedos.current.get(e.pointerId);
    if (!antes) return;
    const outro = [...dedos.current].find(([id]) => id !== e.pointerId)?.[1];
    const dx = e.clientX - antes.x, dy = e.clientY - antes.y;
    andou.current += Math.abs(dx) + Math.abs(dy);
    dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (andou.current > 6) svg.current?.setPointerCapture(e.pointerId);
    if (outro) zoom(Math.hypot(e.clientX - outro.x, e.clientY - outro.y) / (Math.hypot(antes.x - outro.x, antes.y - outro.y) || 1));
    else {
      const escala = svg.current?.getScreenCTM()?.a || 1;
      setCam((c) => limitar({ ...c, x: c.x + dx / escala, y: c.y + dy / escala }));
    }
  }
  const soltar = (e: React.PointerEvent) => dedos.current.delete(e.pointerId);
  const fundoArtistas = jogo.contratados.map((id) => ARTISTAS.find((a) => a.id === id)!);
  const paredes = jogo.expandida ? 15 : 10;

  return (
    <>
      <svg
        ref={svg}
        viewBox="-440 -130 880 560"
        className="absolute inset-0 h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
        onWheel={(e) => zoom(e.deltaY < 0 ? 1.1 : 0.9)}
        onPointerDown={(e) => { if (!dedos.current.size) andou.current = 0; dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); }}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onClickCapture={(e) => andou.current > 6 && e.stopPropagation()}
      >
        <g transform={`translate(${cam.x} ${cam.y + 100}) scale(${cam.z}) translate(${jogo.expandida ? -100 : 0} -100)`}>
          <Bloco x={-0.3} y={-0.3} w={paredes + 0.6} d={10.6} h={18} z={-18} cor="#3b2f6b" />
          {sala(0, 0, 5, 5, "#7c3f58", "Estúdio")}
          {sala(5, 0, 5, 5, "#2f6f8f", "Escritório")}
          {sala(0, 5, 5, 5, "#b7791f", "Convivência")}
          {sala(5, 5, 5, 5, "#4c6ef5", "Recepção")}
          {jogo.expandida && sala(10, 0, 5, 10, "#0f9f7a", "Ensaio")}
          <Bloco x={-0.2} y={0} w={0.2} d={10} h={100} cor="#8b7bd8" />
          <Bloco x={0} y={-0.2} w={paredes} d={0.2} h={100} cor="#a394ee" />
          <Bloco x={4.9} y={0} w={0.15} d={3.5} h={45} cor="#c4b5fd" />
          <Bloco x={0} y={4.9} w={3.5} d={0.15} h={30} cor="#c4b5fd" />

          <Alvo nome="Mesa de mixagem: melhorar o estúdio" onClick={() => abrir("construcao")}>
            <Bloco x={0.5} y={0.6} w={2.6} d={1} h={30} cor="#2b2845" />
            {Array.from({ length: 4 + jogo.estudio * 2 }, (_, i) => <Bloco key={i} x={0.65 + i * 0.19} y={0.85} w={0.08} d={0.4} h={4} z={30} cor={i % 2 ? "#22d3ee" : "#f472b6"} />)}
          </Alvo>
          <Alvo nome="Microfone: produzir música" onClick={() => abrir("estudio")}>
            <Bloco x={3} y={2.6} w={0.6} d={0.6} h={4} cor="#15132a" />
            <Bloco x={3.27} y={2.87} w={0.08} d={0.08} h={55} cor="#e5e7eb" />
            <Bloco x={3.15} y={2.75} w={0.32} d={0.32} h={20} z={55} cor="#f43f5e" />
          </Alvo>
          <Alvo nome="Mesa do escritório: administrar" onClick={() => abrir("escritorio")}>
            <Bloco x={6.6} y={1.2} w={2.2} d={1.1} h={28} cor="#8b5a2b" />
            <Bloco x={7.2} y={1.4} w={1} d={0.12} h={26} z={32} cor="#111827" />
            <Bloco x={7.4} y={2.7} w={0.7} d={0.7} h={18} cor="#ef4444" />
          </Alvo>
          <Bloco x={9} y={0.3} w={0.7} d={0.7} h={70} cor="#475569" />

          <Bloco x={0.5} y={6} w={0.9} d={2.8} h={18} cor="#db2777" />
          <Bloco x={0.3} y={6} w={0.3} d={2.8} h={36} cor="#be185d" />
          <Bloco x={2.2} y={6.8} w={1} d={1} h={14} cor="#fde68a" />

          <Alvo nome="Balcão da recepção: encontrar artistas" onClick={() => abrir("artistas")}>
            <Bloco x={6.4} y={6.6} w={2.4} d={0.8} h={34} cor="#f8fafc" />
            <Bloco x={7} y={6.7} w={0.5} d={0.1} h={16} z={34} cor="#111827" />
          </Alvo>
          <Bloco x={9.2} y={9} w={0.5} d={0.5} h={18} cor="#c2410c" />
          <Bloco x={9.05} y={8.85} w={0.8} d={0.8} h={28} z={18} cor="#22c55e" />

          {jogo.expandida && (
            <Alvo nome="Palco de ensaio: organizar shows" onClick={() => abrir("shows")}>
              <Bloco x={11} y={2} w={3} d={3} h={14} cor="#312e81" />
              <Bloco x={11.2} y={2.2} w={0.7} d={0.7} h={40} z={14} cor="#111827" />
              <Bloco x={13.1} y={2.2} w={0.7} d={0.7} h={40} z={14} cor="#111827" />
            </Alvo>
          )}
          <Pessoa x={8} y={6} cor="#14b8a6" pele="#e0ac85" />
          {fundoArtistas.map((a, i) => (
            <Alvo key={a.id} nome={`Perfil de ${a.nome}`} onClick={() => abrir("artistas")}>
              <Pessoa x={1.5 + (i % 3) * 1.3} y={i < 3 ? 8.8 : 3.8} cor={a.cor} pele={a.pele} />
            </Alvo>
          ))}
        </g>
      </svg>
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2">
        {([["+", "Aproximar", () => zoom(1.2)], ["−", "Afastar", () => zoom(0.8)], ["⌂", "Ver a gravadora inteira", () => setCam({ x: 0, y: 0, z: 1 })]] as const).map(([s, n, f]) => (
          <button key={n} aria-label={n} title={n} onClick={f} className="botao size-10 text-lg">{s}</button>
        ))}
      </div>
    </>
  );
}
