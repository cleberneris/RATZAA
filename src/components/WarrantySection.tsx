"use client";

import { RATZA_DATA } from "@/data/ratzaData";

export default function WarrantySection() {
  const hasAssistanceInfo = Boolean(
    RATZA_DATA.commercial.technicalAssistanceAndParts.trim()
  );

  return (
    <section
      id="garantia"
      aria-label="Garantia e assistência"
      className="relative z-20 w-full border-t border-zinc-900/80 bg-black py-16 text-white sm:py-20"
    >
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#84f800]/40 bg-zinc-950/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#84f800]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#84f800]" />
            <span>Garantia</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Construída para rodar com{" "}
            <span className="text-[#84f800]">tranquilidade</span>
          </h2>
        </div>

        <div
          className={`grid grid-cols-1 gap-5 ${
            hasAssistanceInfo ? "md:grid-cols-2" : "md:grid-cols-2"
          }`}
        >
          {/* Card Garantia confirmada */}
          <article className="flex flex-col justify-between rounded-[28px] border border-[#84f800]/35 bg-zinc-950/75 p-7 backdrop-blur-xl">
            <div>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#84f800]/50 bg-black text-[#84f800] shadow-[0_0_16px_rgba(132,248,0,0.3)]">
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
                    d="M9 12.75L11.25 15 15 9.75M12 3.75c3.27 0 6.27.75 7.5 1.5 0 8.25-3.75 14.25-7.5 15.75-3.75-1.5-7.5-7.5-7.5-15.75 1.23-.75 4.23-1.5 7.5-1.5z"
                  />
                </svg>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Cobertura de fábrica
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-[#84f800]">
                {RATZA_DATA.commercial.warranty}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Motor elétrico de {RATZA_DATA.specs.power} com cobertura
                garantida de {RATZA_DATA.commercial.warranty}.
              </p>
            </div>
          </article>

          {/* Card Componentes estruturais confirmados (ou Assistência quando preenchida) */}
          {hasAssistanceInfo ? (
            <article className="flex flex-col justify-between rounded-[28px] border border-[#84f800]/30 bg-zinc-950/75 p-7 backdrop-blur-xl">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Assistência técnica e peças
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {RATZA_DATA.commercial.technicalAssistanceAndParts}
                </p>
              </div>
            </article>
          ) : (
            <article className="flex flex-col justify-between rounded-[28px] border border-[#84f800]/30 bg-zinc-950/75 p-7 backdrop-blur-xl">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#84f800]/50 bg-black text-[#84f800] shadow-[0_0_16px_rgba(132,248,0,0.3)]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l2.5 2.5"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Especificações estruturais
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  <li>• Quadro: {RATZA_DATA.specs.frame.toLowerCase()}</li>
                  <li>• Freios: {RATZA_DATA.specs.brakes.toLowerCase()}</li>
                  <li>• Bateria: {RATZA_DATA.specs.battery.toLowerCase()}</li>
                  <li>• Carregador: {RATZA_DATA.specs.charger.toLowerCase()}</li>
                </ul>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
