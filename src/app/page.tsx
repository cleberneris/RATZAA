"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import ScrollCanvasSequence from "@/components/ScrollCanvasSequence";
import HeroCallouts from "@/components/HeroCallouts";
import BentoGridSection from "@/components/BentoGridSection";
import AboutSection from "@/components/AboutSection";
import WarrantySection from "@/components/WarrantySection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { RATZA_DATA } from "@/data/ratzaData";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const discountValue = RATZA_DATA.commercial.waitlistDiscount.trim();

  return (
    <div className="relative w-full overflow-x-clip bg-black text-white selection:bg-[#84f800] selection:text-black">
      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* ========================================================= */}
      {/* SCROLL TRACK FOR HERO CINEMATIC CANVAS SEQUENCE           */}
      {/* Fundo escuro no topo e revelação gradual da scooter       */}
      {/* ========================================================= */}
      <div
        ref={containerRef}
        className="relative h-[320vh] w-full sm:h-[360vh] lg:h-[400vh]"
      >
        {/* Sticky Fullscreen Viewport */}
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
          {/* ========================================================= */}
          {/* CINEMATIC HTML5 CANVAS SEQUENCE (BEHIND HERO)             */}
          {/* ========================================================= */}
          <ScrollCanvasSequence containerRef={containerRef} />
          <HeroCallouts containerRef={containerRef} />

          {/* ========================================================= */}
          {/* BACKGROUND ATMOSPHERE & LIGHTING EFFECTS                  */}
          {/* ========================================================= */}
          <div className="pointer-events-none absolute -top-24 left-1/2 z-[2] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#84f800]/10 blur-[140px]" />
          <div className="pointer-events-none absolute right-0 top-1/4 z-[2] h-[450px] w-[450px] rounded-full bg-[#84f800]/8 blur-[160px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 z-[2] h-[300px] w-[400px] rounded-full bg-[#84f800]/10 blur-[130px]" />

          {/* Diagonal Neon Laser Light Beams */}
          <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
            <div
              className="absolute -top-32 right-1/4 h-[2px] w-[850px] origin-top-left rotate-[40deg] bg-gradient-to-r from-transparent via-[#84f800] to-transparent opacity-80 blur-[0.5px]"
              style={{
                boxShadow:
                  "0 0 12px #84f800, 0 0 35px rgba(132, 248, 0, 0.6), 0 0 70px rgba(132, 248, 0, 0.3)",
              }}
            />
            <div
              className="absolute left-1/3 top-12 h-[1.5px] w-[700px] origin-top-left rotate-[28deg] bg-gradient-to-r from-transparent via-[#84f800]/70 to-transparent opacity-70 blur-[1px]"
              style={{
                boxShadow:
                  "0 0 15px rgba(132, 248, 0, 0.4), 0 0 40px rgba(132, 248, 0, 0.2)",
              }}
            />
            <div className="absolute right-12 top-1/3 h-[1px] w-[450px] rotate-[-35deg] bg-gradient-to-r from-transparent via-[#84f800]/40 to-transparent blur-[1px]" />
          </div>

          {/* ========================================================= */}
          {/* HERO SECTION INTERFACE (ON TOP OF CANVAS)                 */}
          {/* ========================================================= */}
          <div className="pointer-events-auto relative z-10 flex min-h-screen w-full flex-col justify-between">
            <Navbar />

            <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-6 md:px-12 lg:px-16">
              <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* LEFT COLUMN: Main Heading, Subtitle & CTAs */}
                <div className="z-20 flex flex-col items-start justify-center lg:col-span-6 xl:col-span-5">
                  <h1 className="flex flex-col gap-0.5 text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                    <span
                      className="block animate-word-fade-up"
                      style={{ animationDelay: "0ms" }}
                    >
                      LIGUE.
                    </span>
                    <span
                      className="block animate-word-fade-up"
                      style={{ animationDelay: "150ms" }}
                    >
                      ACELERE.
                    </span>
                    <span
                      className="block animate-word-fade-up"
                      style={{ animationDelay: "300ms" }}
                    >
                      <span className="inline-block whitespace-nowrap text-[#84f800] animate-neon-pulse-slow">
                        SEJA LIVRE.
                      </span>
                    </span>
                  </h1>

                  <div className="my-5 h-[2.5px] w-12 rounded-full bg-[#84f800] shadow-[0_0_10px_#84f800]" />

                  <p className="max-w-md text-sm leading-relaxed text-zinc-200 animate-subtitle-fade sm:text-base">
                    <span className="font-semibold text-[#84f800]">
                      Praticidade
                    </span>
                    ,{" "}
                    <span className="font-semibold text-[#84f800]">
                      liberdade
                    </span>{" "}
                    e{" "}
                    <span className="font-semibold text-[#84f800]">estilo</span>{" "}
                    para ir do trabalho à praia sem depender de combustível.
                  </p>

                  {discountValue && (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#84f800]/45 bg-black/75 px-3.5 py-1 text-xs font-semibold text-[#84f800]">
                      Desconto na lista de espera: {discountValue}
                    </p>
                  )}

                  {/* Action Buttons: Primary + Secondary */}
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#contato"
                      className="group inline-flex items-center gap-3 rounded-full bg-[#84f800] px-7 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-[#97ff1e] hover:shadow-[0_0_30px_rgba(132,248,0,0.6)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] focus-visible:ring-offset-2 sm:text-base"
                    >
                      <span>Entrar na lista de espera</span>
                      <span className="flex h-5 w-5 items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                        <svg
                          className="h-4 w-4 stroke-[3]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8.25 4.5l7.5 7.5-7.5 7.5"
                          />
                        </svg>
                      </span>
                    </a>

                    <a
                      href={RATZA_DATA.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full border border-[#84f800] bg-black/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-[#84f800]/15 hover:text-[#84f800] hover:shadow-[0_0_20px_rgba(132,248,0,0.35)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] sm:text-base"
                      aria-label="Falar no WhatsApp com a equipe da Ratza"
                    >
                      <svg
                        className="h-4 w-4 shrink-0 fill-current text-[#84f800] transition-transform duration-300 group-hover:scale-110"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                      </svg>
                      <span>Falar no WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* CENTER/RIGHT AREA: Open Showcase for Scooter Silhouette */}
                <div className="pointer-events-none relative flex min-h-[200px] items-center justify-center sm:min-h-[280px] lg:col-span-6 lg:min-h-[520px] xl:col-span-7">
                  <div className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-3/4 -translate-x-1/2 rounded-full bg-[#84f800]/15 blur-2xl" />
                </div>
              </div>
            </main>

            {/* Bottom Ground Laser Line */}
            <div className="relative z-10 w-full overflow-hidden pb-4">
              <div className="relative h-[2px] w-full">
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-[#84f800] to-transparent"
                  style={{
                    boxShadow:
                      "0 0 15px #84f800, 0 0 30px rgba(132, 248, 0, 0.6)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* BENTO GRID                                                */}
      {/* ========================================================= */}
      <BentoGridSection />

      {/* ========================================================= */}
      {/* SOBRE A RATZA (#sobre)                                    */}
      {/* ========================================================= */}
      <AboutSection />

      {/* ========================================================= */}
      {/* GARANTIA E ASSISTÊNCIA                                    */}
      {/* ========================================================= */}
      <WarrantySection />

      {/* ========================================================= */}
      {/* FAQ EM SANFONA (#faq)                                     */}
      {/* ========================================================= */}
      <FaqSection />

      {/* ========================================================= */}
      {/* CONTATO, FORMULÁRIO & RODAPÉ (#contato)                   */}
      {/* ========================================================= */}
      <ContactSection />
    </div>
  );
}
