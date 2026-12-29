"use client";

import { RATZA_DATA } from "@/data/ratzaData";

const CONFIRMED_HIGHLIGHTS = [
  { label: "Potência", value: RATZA_DATA.specs.power },
  { label: "Velocidade de fábrica", value: RATZA_DATA.specs.maxSpeed },
  { label: "Autonomia", value: RATZA_DATA.specs.autonomyRange },
  { label: "Entre-eixos", value: RATZA_DATA.specs.wheelbase },
  { label: "Peso suportado", value: RATZA_DATA.specs.maxLoad },
  { label: "Quadro", value: RATZA_DATA.specs.frame },
  { label: "Freios", value: RATZA_DATA.specs.brakes },
  { label: "Pneus", value: RATZA_DATA.specs.tires },
];

export default function AboutSection() {
  return (
    <section
      id="sobre"
      aria-label="Sobre a Ratza"
      className="relative z-20 w-full border-t border-zinc-900/80 bg-black py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-10 h-[360px] w-[360px] rounded-full bg-[#84f800]/6 blur-[150px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[32px] border border-[#84f800]/30 bg-zinc-950/70 p-7 backdrop-blur-2xl sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#84f800]/40 bg-black/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#84f800]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#84f800]" />
              <span>Sobre a Ratza</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Mobilidade elétrica{" "}
              <span className="text-[#84f800]">prática e leve</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              A Ratza é uma scooter elétrica com lançamento previsto para{" "}
              <strong className="font-semibold text-white">
                {RATZA_DATA.launchYear}
              </strong>
              , criada para tornar o dia a dia mais livre e prático — do trajeto
              para o trabalho aos momentos de lazer e praia, sem depender de
              combustível.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Entrega prevista para{" "}
              <strong className="font-semibold text-[#84f800]">
                {RATZA_DATA.commercial.deliveryRegions}
              </strong>
              . Quem entra na lista de espera acompanha as novidades do
              lançamento em primeira mão.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
            {CONFIRMED_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-zinc-800/90 bg-black/75 p-4"
              >
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm font-bold text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
