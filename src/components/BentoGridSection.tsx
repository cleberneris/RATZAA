"use client";

import { useState } from "react";
import AnimatedNumber from "@/components/AnimatedNumber";
import { RATZA_DATA } from "@/data/ratzaData";

type RidingMode = "ECO" | "CONFORTO" | "SPORT";

interface ModeDetail {
  id: RidingMode;
  label: string;
  summary: string;
  speedHint: string;
}

const RIDING_MODES: ModeDetail[] = [
  {
    id: "ECO",
    label: "Eco",
    summary: `Prioriza autonomia (${RATZA_DATA.specs.autonomyRange}).`,
    speedHint: "24",
  },
  {
    id: "CONFORTO",
    label: "Conforto",
    summary: "Equilíbrio leve para o trajeto diário na cidade.",
    speedHint: "28",
  },
  {
    id: "SPORT",
    label: "Sport",
    summary: `Resposta ágil dos ${RATZA_DATA.specs.power} até ${RATZA_DATA.specs.maxSpeed}.`,
    speedHint: "32",
  },
];

const COLOR_OPTIONS = [
  {
    id: "preto",
    name: "Preto",
    swatchClass: "bg-zinc-900 border-zinc-500",
    ringClass: "ring-zinc-400",
  },
  {
    id: "verde",
    name: "Verde",
    swatchClass: "bg-[#84f800] border-[#84f800]",
    ringClass: "ring-[#84f800]",
  },
  {
    id: "cinza",
    name: "Cinza",
    swatchClass: "bg-zinc-400 border-zinc-300",
    ringClass: "ring-zinc-300",
  },
] as const;

const SPECS_CHIPS = [
  { label: "Potência", value: RATZA_DATA.specs.power },
  { label: "Autonomia", value: RATZA_DATA.specs.autonomyRange },
  { label: "Recarga", value: RATZA_DATA.specs.chargeTime },
  { label: "Bateria", value: "72V 30Ah removível" },
];

export default function BentoGridSection() {
  const [selectedMode, setSelectedMode] = useState<RidingMode>("ECO");
  const [keylessActive, setKeylessActive] = useState(true);
  const [selectedColor, setSelectedColor] = useState<string>("verde");

  const scrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("contato");
    if (!target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const activeModeDetail =
    RIDING_MODES.find((m) => m.id === selectedMode) ?? RIDING_MODES[0];

  const discountValue = RATZA_DATA.commercial.waitlistDiscount;

  return (
    <section
      aria-label="Diferenciais da Ratza"
      className="relative z-20 w-full overflow-hidden border-t border-zinc-900/80 bg-black py-16 text-white sm:py-20"
    >
      {/* Brilhos ambientais em verde neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-[#84f800]/8 blur-[170px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 h-[480px] w-[480px] rounded-full bg-[#84f800]/6 blur-[170px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-8 xl:px-12">
        {/* Cabeçalho da seção */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#84f800]/45 bg-zinc-950/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#84f800] backdrop-blur-xl shadow-[0_0_20px_rgba(132,248,0,0.18)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#84f800]" />
            <span>Pré-lançamento {RATZA_DATA.launchYear}</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Liberdade na Cidade,{" "}
            <span className="text-[#84f800] drop-shadow-[0_0_24px_rgba(132,248,0,0.4)]">
              Sem Complicação
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Mais leveza para ir ao trabalho, curtir a praia e aproveitar o lazer sem depender de trânsito ou combustível.
          </p>
        </div>

        {/* =============================================================== */}
        {/* BENTO GRID RESPONSIVO (sempre visível mesmo sem animação JS)    */}
        {/* Mobile: 1 col (Central -> CTA -> demais cards)                  */}
        {/* Tablet: 2 cols (Central e CTA em destaque -> pares balanceados) */}
        {/* Desktop: 3 cols assimétricas [1.18fr | 1.28fr | 1.18fr]         */}
        {/* =============================================================== */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[1.18fr_1.28fr_1.18fr] lg:items-stretch lg:gap-6">
          {/* ============================================================= */}
          {/* COLUNA ESQUERDA (Desktop): Zero Emissões + Até 60 km + CTA    */}
          {/* ============================================================= */}
          <div className="contents lg:order-1 lg:flex lg:flex-col lg:gap-6">
            {/* CARD L1: Zero Emissões */}
            <article className="order-3 lg:order-1 group relative flex flex-col justify-between rounded-[28px] border border-[#84f800]/30 bg-zinc-950/70 p-6 backdrop-blur-2xl transition-transform duration-300 hover:border-[#84f800]/65 motion-reduce:transition-none sm:p-7">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#84f800]/50 bg-black text-[#84f800] shadow-[0_0_15px_rgba(132,248,0,0.3)]">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-white">
                    Zero Emissões
                  </h3>
                </div>

                {/* Três mini-benefícios confirmados com ícone */}
                <ul className="mt-4 space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-zinc-200">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#84f800]/35 bg-black/80 text-[#84f800]">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                        />
                      </svg>
                    </span>
                    <span>Sem combustível</span>
                  </li>

                  <li className="flex items-center gap-3 text-sm font-medium text-zinc-200">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#84f800]/35 bg-black/80 text-[#84f800]">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </span>
                    <span>Recarga em tomada comum ({RATZA_DATA.specs.charger.toLowerCase()})</span>
                  </li>

                  <li className="flex items-center gap-3 text-sm font-medium text-zinc-200">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#84f800]/35 bg-black/80 text-[#84f800]">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <rect x="6" y="7" width="12" height="13" rx="2" />
                        <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" />
                      </svg>
                    </span>
                    <span>Bateria {RATZA_DATA.specs.battery.toLowerCase()}</span>
                  </li>
                </ul>
              </div>
            </article>

            {/* CARD L2: Até 60 km + Seletor Segmentado ECO / CONFORTO / SPORT */}
            <article className="order-4 lg:order-2 group relative flex flex-col justify-between rounded-[28px] border border-[#84f800]/30 bg-zinc-950/70 p-6 backdrop-blur-2xl transition-transform duration-300 hover:border-[#84f800]/65 motion-reduce:transition-none sm:p-7">
              <div>
                <div className="text-4xl font-extrabold tracking-tight text-[#84f800] drop-shadow-[0_0_16px_rgba(132,248,0,0.4)] sm:text-5xl">
                  Até <AnimatedNumber value={RATZA_DATA.specs.autonomyMaxKm} /> km
                </div>
                <p className="mt-2 text-sm font-medium text-zinc-200">
                  Autonomia de {RATZA_DATA.specs.autonomyRange} por carga.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Varia conforme peso, relevo e modo de condução.
                </p>
              </div>

              {/* Botões segmentados sem sobreposição (ECO / CONFORTO / SPORT) */}
              <div className="mt-6">
                <div
                  role="group"
                  aria-label="Selecionar modo de condução"
                  className="grid grid-cols-3 gap-1.5 rounded-2xl border border-zinc-800 bg-black/80 p-1.5"
                >
                  {RIDING_MODES.map((mode) => {
                    const isSelected = selectedMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSelectedMode(mode.id)}
                        aria-pressed={isSelected}
                        className={`rounded-xl px-2 py-2 text-xs font-bold tracking-wide transition-[transform,opacity] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] active:scale-95 ${
                          isSelected
                            ? "bg-[#84f800] text-black shadow-[0_0_16px_rgba(132,248,0,0.45)]"
                            : "bg-transparent text-zinc-300 hover:bg-zinc-900 hover:text-white"
                        }`}
                      >
                        {mode.id}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-sm text-zinc-300">
                  {activeModeDetail.summary}
                </p>
              </div>
            </article>

            {/* CARD L3: CTA Principal (2º no mobile, fundo da esquerda no desktop) */}
            <article className="order-2 md:col-span-2 lg:col-span-1 lg:order-3 relative flex flex-col justify-center rounded-[28px] border border-[#84f800]/45 bg-zinc-950/80 p-5 backdrop-blur-2xl shadow-[0_0_30px_rgba(132,248,0,0.12)] transition-transform duration-300 hover:border-[#84f800]/80 motion-reduce:transition-none lg:p-4 xl:p-6">
              {discountValue && (
                <p className="mb-2.5 text-center text-xs font-semibold text-[#84f800]">
                  Desconto da lista de espera: {discountValue}
                </p>
              )}

              <a
                href="#contato"
                onClick={scrollToWaitlist}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#84f800] px-4 py-3.5 text-center text-sm font-bold text-black shadow-[0_0_25px_rgba(132,248,0,0.45)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#97ff1e] hover:shadow-[0_0_35px_rgba(132,248,0,0.7)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:whitespace-nowrap"
              >
                <span>Entrar na lista de espera</span>
              </a>

              <div className="mt-3.5 flex flex-col items-center gap-1.5 text-center">
                <a
                  href={RATZA_DATA.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-zinc-300 underline decoration-[#84f800]/60 underline-offset-4 transition-colors hover:text-[#84f800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] rounded-sm px-1"
                >
                  Prefere falar no WhatsApp?
                </a>
                <p className="text-xs leading-relaxed text-zinc-400">
                  Sem spam. Você só recebe o aviso do lançamento em {RATZA_DATA.launchYear}.
                </p>
              </div>
            </article>
          </div>

          {/* ============================================================= */}
          {/* COLUNA CENTRAL: Card Principal (1º no mobile/tablet) + 2 Cards*/}
          {/* ============================================================= */}
          <div className="contents lg:order-2 lg:flex lg:flex-col lg:gap-6">
            {/* CARD C1: Card Central com Orbe Neon */}
            <article className="order-1 md:col-span-2 lg:col-span-1 lg:order-1 group relative flex flex-1 flex-col items-center justify-between overflow-hidden rounded-[32px] border border-[#84f800]/35 bg-zinc-950/75 p-7 backdrop-blur-2xl transition-transform duration-300 hover:border-[#84f800]/75 motion-reduce:transition-none sm:p-9">
              {/* Brilho radial atrás do orbe */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#84f800]/16 via-emerald-500/8 to-transparent blur-[90px]"
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Tag superior */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#84f800]/45 bg-black/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#84f800] backdrop-blur-xl shadow-[0_0_15px_rgba(132,248,0,0.2)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#84f800]" />
                  <span>SCOOTER ELÉTRICA {RATZA_DATA.specs.power}</span>
                </div>

                {/* Novo Título */}
                <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Do trabalho{" "}
                  <span className="text-[#84f800] drop-shadow-[0_0_20px_rgba(132,248,0,0.45)]">
                    à praia
                  </span>
                </h3>

                {/* Subtítulo sem menção a CNH */}
                <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-200 sm:text-base">
                  A scooter elétrica pensada para o seu dia a dia, lazer de fim de semana e trajetos leves sem combustível.
                </p>
              </div>

              {/* Orbe / Anel Verde Neon limpo (sem código binário, respeitando prefers-reduced-motion) */}
              <div
                aria-hidden="true"
                className="relative my-8 flex select-none items-center justify-center"
              >
                <div className="animate-orb-spin absolute h-56 w-56 rounded-full border border-[#84f800]/30 sm:h-64 sm:w-64" />
                <div className="animate-orb-spin-reverse absolute h-44 w-44 rounded-full border border-dashed border-[#84f800]/25 sm:h-52 sm:w-52" />

                <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-black shadow-[0_0_55px_rgba(132,248,0,0.45)] sm:h-44 sm:w-44">
                  <div className="animate-orb-pulse absolute inset-0 rounded-full bg-gradient-to-tr from-[#84f800]/80 via-emerald-500/40 to-transparent mix-blend-screen" />
                  <div className="animate-orb-spin absolute inset-2 rounded-full border border-[#84f800]/60" />

                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-black/95 shadow-[inset_0_0_25px_rgba(0,0,0,0.95)] sm:h-28 sm:w-28">
                    <div className="animate-orb-pulse h-5 w-5 rounded-full bg-[#84f800] shadow-[0_0_20px_#84f800,0_0_40px_#84f800]" />
                  </div>

                  <div className="pointer-events-none absolute inset-0 rounded-full border border-[#84f800]/55" />
                </div>
              </div>

              {/* Hastes de conexão inferiores */}
              <div
                aria-hidden="true"
                className="relative flex items-center justify-center gap-16 pt-1"
              >
                <div className="h-5 w-[2px] bg-gradient-to-b from-[#84f800] to-transparent shadow-[0_0_10px_#84f800]" />
                <div className="h-5 w-[2px] bg-gradient-to-b from-[#84f800] to-transparent shadow-[0_0_10px_#84f800]" />
              </div>
            </article>

            {/* Sub-cards inferiores da coluna central */}
            <div className="contents lg:order-2 lg:grid lg:grid-cols-2 lg:gap-6">
              {/* CARD C2: Modos de Condução */}
              <article className="order-5 lg:order-1 group relative flex flex-col justify-between rounded-[28px] border border-[#84f800]/30 bg-zinc-950/70 p-6 backdrop-blur-2xl transition-transform duration-300 hover:border-[#84f800]/65 motion-reduce:transition-none">
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#84f800]/50 bg-black text-[#84f800] shadow-[0_0_15px_rgba(132,248,0,0.35)]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <line x1="6" y1="3" x2="6" y2="15" />
                      <circle cx="18" cy="6" r="3" />
                      <circle cx="6" cy="18" r="3" />
                      <path d="M18 9a9 9 0 0 1-9 9" />
                    </svg>
                  </div>

                  <h4 className="text-lg font-bold text-white">
                    Modos de Condução
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Escolha entre{" "}
                    <span className="font-semibold text-white">Eco</span>,{" "}
                    <span className="font-semibold text-white">Conforto</span> e{" "}
                    <span className="font-semibold text-white">Sport</span> para
                    cada momento do trajeto.
                  </p>
                </div>

                {/* Indicadores sincronizados Eco / Conforto / Sport */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {RIDING_MODES.map((mode) => {
                    const active = selectedMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSelectedMode(mode.id)}
                        aria-label={`Ativar modo ${mode.label}`}
                        aria-pressed={active}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] active:scale-95 ${
                          active
                            ? "border-[#84f800] bg-[#84f800]/15 text-[#84f800]"
                            : "border-zinc-800 bg-black/70 text-zinc-300 hover:border-[#84f800]/50"
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </article>

              {/* CARD C3: Painel Digital com Mockup (sem números sobrepostos) */}
              <article className="order-6 lg:order-2 group relative flex flex-col justify-between rounded-[28px] border border-[#84f800]/30 bg-zinc-950/70 p-6 backdrop-blur-2xl transition-transform duration-300 hover:border-[#84f800]/65 motion-reduce:transition-none">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Painel Digital
                  </h4>

                  {/* Mockup limpo e sem colisão de texto */}
                  <div
                    aria-label="Prévia do painel digital mostrando velocidade, modo e bateria"
                    className="mt-3 rounded-2xl border border-[#84f800]/40 bg-black/90 p-3.5 shadow-[inset_0_0_20px_rgba(132,248,0,0.08)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                      <span className="rounded bg-[#84f800]/15 px-2 py-0.5 font-bold text-[#84f800]">
                        {selectedMode}
                      </span>
                      <span className="flex items-center gap-1.5 text-zinc-200">
                        <span className="inline-flex gap-0.5" aria-hidden="true">
                          <span className="h-2.5 w-1 rounded-sm bg-[#84f800]" />
                          <span className="h-2.5 w-1 rounded-sm bg-[#84f800]" />
                          <span className="h-2.5 w-1 rounded-sm bg-[#84f800]" />
                          <span className="h-2.5 w-1 rounded-sm bg-[#84f800]" />
                        </span>
                        <span>72V</span>
                      </span>
                    </div>

                    <div className="mt-3 flex flex-col gap-1 border-t border-zinc-800/80 pt-2.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono text-2xl font-extrabold leading-none text-white">
                          {activeModeDetail.speedHint}
                        </span>
                        <span className="text-xs font-semibold text-[#84f800]">
                          km/h
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                        <span>Bateria 30Ah</span>
                        <span>{RATZA_DATA.specs.power}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Velocidade, modo de condução e nível de bateria sempre à vista.
                </p>
              </article>
            </div>
          </div>

          {/* ============================================================= */}
          {/* COLUNA DIREITA: Partida Keyless (topo) + Acessórios & Cores   */}
          {/* ============================================================= */}
          <div className="contents lg:order-3 lg:flex lg:flex-col lg:gap-6">
            {/* CARD R1: Partida Keyless Interativa */}
            <article className="order-7 lg:order-1 group relative flex flex-col justify-between rounded-[28px] border border-[#84f800]/30 bg-zinc-950/70 p-6 backdrop-blur-2xl transition-transform duration-300 hover:border-[#84f800]/65 motion-reduce:transition-none sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Partida Keyless
                  </h4>
                  <span
                    className={`mt-1 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      keylessActive ? "text-[#84f800]" : "text-zinc-400"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        keylessActive
                          ? "bg-[#84f800] shadow-[0_0_8px_#84f800]"
                          : "bg-zinc-600"
                      }`}
                    />
                    {keylessActive ? "Pronta para acelerar" : "Em espera"}
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={keylessActive}
                  aria-label="Alternar demonstração da Partida Keyless"
                  onClick={() => setKeylessActive(!keylessActive)}
                  className={`relative flex h-10 w-[68px] shrink-0 cursor-pointer items-center rounded-full border p-1 transition-[transform,opacity,border-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] ${
                    keylessActive
                      ? "border-[#84f800] bg-black shadow-[0_0_20px_rgba(132,248,0,0.45)]"
                      : "border-zinc-700 bg-zinc-900"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full shadow-md transition-transform duration-300 motion-reduce:transition-none ${
                      keylessActive
                        ? "translate-x-[30px] bg-[#84f800] text-black shadow-[0_0_14px_#84f800]"
                        : "translate-x-0 bg-zinc-700 text-zinc-200"
                    }`}
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </span>
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                Liga sem chave, direto no botão.
              </p>
            </article>

            {/* CARD R2: Acessórios & Cores + Specs 2x2 */}
            <article className="order-8 lg:order-2 group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[28px] border border-[#84f800]/30 bg-zinc-950/70 p-6 backdrop-blur-2xl transition-transform duration-300 hover:border-[#84f800]/65 motion-reduce:transition-none sm:p-7">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#84f800]/55 bg-black/80 px-3 py-1 text-xs font-semibold text-[#84f800]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#84f800]" />
                    Lançamento {RATZA_DATA.launchYear}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-200">
                    Vagas limitadas na lista de espera
                  </span>
                </div>

                <h4 className="text-xl font-bold text-white">
                  Acessórios & Cores
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Personalize sua Ratza com bagageiro, suporte para celular e cores exclusivas.
                </p>

                {/* Seletor visual de cores */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    <span>Cores</span>
                    <span className="text-[#84f800]">
                      {COLOR_OPTIONS.find((c) => c.id === selectedColor)?.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    {COLOR_OPTIONS.map((color) => {
                      const isActive = selectedColor === color.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => setSelectedColor(color.id)}
                          aria-label={`Cor ${color.name}`}
                          aria-pressed={isActive}
                          className={`group/color relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] ${
                            color.swatchClass
                          } ${
                            isActive
                              ? `ring-2 ${color.ringClass} ring-offset-2 ring-offset-black`
                              : ""
                          }`}
                        >
                          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-zinc-700 bg-black px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/color:opacity-100 group-focus-visible/color:opacity-100">
                            {color.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Lista clara de acessórios */}
                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  <li className="flex items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-black/60 px-3.5 py-2.5 text-sm font-medium text-zinc-200">
                    <svg
                      className="h-4 w-4 shrink-0 text-[#84f800]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"
                      />
                    </svg>
                    <span>Bagageiro traseiro</span>
                  </li>
                  <li className="flex items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-black/60 px-3.5 py-2.5 text-sm font-medium text-zinc-200">
                    <svg
                      className="h-4 w-4 shrink-0 text-[#84f800]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="7" y="2" width="10" height="20" rx="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                    <span>Suporte para celular</span>
                  </li>
                </ul>
              </div>

              {/* 4 chips alinhados em grid 2x2 */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-zinc-800/80 pt-5">
                {SPECS_CHIPS.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-[#84f800]/25 bg-black/75 px-3 py-2 text-left"
                  >
                    <span className="block text-xs font-bold text-[#84f800]">
                      {spec.value}
                    </span>
                    <span className="block text-[11px] font-medium text-zinc-400">
                      {spec.label}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
