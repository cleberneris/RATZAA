"use client";

import { useState } from "react";
import { canDisplaySemCnh, RATZA_DATA } from "@/data/ratzaData";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Monta apenas perguntas cujas respostas existem nos dados confirmados.
 * Tópicos sem dado (chuva, subida, preço previsto) e CNH (quando largura
 * não está confirmada <= 70 cm) ficam automaticamente ocultos.
 */
function buildFaqItems(): FaqItem[] {
  const items: FaqItem[] = [];

  if (canDisplaySemCnh() && RATZA_DATA.specs.widthCm !== null) {
    items.push({
      id: "cnh",
      question: "Precisa de CNH para pilotar a Ratza?",
      answer: `O modelo atende aos parâmetros de ${RATZA_DATA.specs.power}, velocidade máxima de fábrica de ${RATZA_DATA.specs.maxSpeed}, largura de ${RATZA_DATA.specs.widthCm} cm e entre-eixos de ${RATZA_DATA.specs.wheelbase}.`,
    });
  }

  if (RATZA_DATA.specs.maxLoad) {
    items.push({
      id: "peso-suportado",
      question: "Qual é o peso suportado pela scooter?",
      answer: `A Ratza suporta ${RATZA_DATA.specs.maxLoad}, contando com quadro em ${RATZA_DATA.specs.frame.toLowerCase()} e pneus ${RATZA_DATA.specs.tires}.`,
    });
  }

  if (RATZA_DATA.specs.chargeTime && RATZA_DATA.specs.battery) {
    items.push({
      id: "recarga",
      question: "Como funciona a recarga e quanto tempo leva?",
      answer: `O tempo de recarga completa é de ${RATZA_DATA.specs.chargeTime}. A bateria de ${RATZA_DATA.specs.battery.toLowerCase()} pode ser retirada para carregar em tomada comum com o carregador ${RATZA_DATA.specs.charger.toLowerCase()}.`,
    });
  }

  if (RATZA_DATA.commercial.deliveryRegions) {
    items.push({
      id: "entrega",
      question: "Para quais regiões haverá entrega?",
      answer: `No lançamento previsto para ${RATZA_DATA.launchYear}, a entrega atenderá ${RATZA_DATA.commercial.deliveryRegions}.`,
    });
  }

  if (RATZA_DATA.commercial.estimatedPrice) {
    items.push({
      id: "preco",
      question: "Qual é o preço previsto?",
      answer: `O valor previsto é de ${RATZA_DATA.commercial.estimatedPrice}.`,
    });
  }

  return items;
}

const FAQ_ITEMS = buildFaqItems();

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  if (FAQ_ITEMS.length === 0) return null;

  return (
    <section
      id="faq"
      aria-label="Perguntas frequentes"
      className="relative z-20 w-full border-t border-zinc-900/80 bg-black py-16 text-white sm:py-20"
    >
      <div className="relative mx-auto max-w-4xl px-6 md:px-10">
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#84f800]/40 bg-zinc-950/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#84f800]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#84f800]" />
            <span>FAQ</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Dúvidas frequentes
          </h2>
          <p className="mt-3 text-sm text-zinc-300 sm:text-base">
            Respostas diretas sobre as especificações e entregas já confirmadas.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-zinc-950/75 transition-colors duration-200 ${
                  isOpen ? "border-[#84f800]/55" : "border-zinc-800/90"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white transition-colors hover:text-[#84f800] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] rounded-2xl sm:px-6 sm:py-5 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm transition-transform duration-200 ${
                        isOpen
                          ? "rotate-45 border-[#84f800] bg-[#84f800] text-black"
                          : "border-zinc-700 bg-black text-[#84f800]"
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-zinc-800/70 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-zinc-300 sm:px-6"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
