"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedNumber from "@/components/AnimatedNumber";
import { RATZA_DATA } from "@/data/ratzaData";

interface HeroCalloutItem {
  id: string;
  badge: string;
  label: string;
  numericValue?: number;
  unit?: string;
  headlineText?: string;
  subtext: string;
  /** Posição vertical do card na lateral direita da Hero (em % da viewport) */
  cardTopPercent: number;
  /** Coordenada normalizada (0..1) na imagem 1280x720 da scooter no canvas */
  targetNormalized: { x: number; y: number };
}

/**
 * Destaques exibidos a partir da 3ª imagem da Hero, usando apenas dados confirmados.
 */
const HERO_CALLOUTS: HeroCalloutItem[] = [
  {
    id: "potencia",
    badge: "01 • POTÊNCIA",
    label: "Potência",
    numericValue: RATZA_DATA.specs.powerW,
    unit: "W",
    subtext: "Força elétrica silenciosa para acompanhar o seu ritmo na cidade.",
    cardTopPercent: 45,
    targetNormalized: { x: 0.515, y: 0.75 },
  },
  {
    id: "autonomia",
    badge: "02 • AUTONOMIA",
    label: "Autonomia",
    headlineText: RATZA_DATA.specs.autonomyRange,
    subtext: `Bateria ${RATZA_DATA.specs.battery.toLowerCase()}, recarga em ${RATZA_DATA.specs.chargeTime}.`,
    cardTopPercent: 44,
    targetNormalized: { x: 0.555, y: 0.535 },
  },
  {
    id: "velocidade",
    badge: "03 • VELOCIDADE",
    label: "Máxima",
    numericValue: RATZA_DATA.specs.maxSpeedKmh,
    unit: "km/h",
    subtext: "Velocidade máxima de fábrica pensada para trajetos urbanos.",
    cardTopPercent: 20,
    targetNormalized: { x: 0.5, y: 0.215 },
  },
  {
    id: "freios",
    badge: "04 • SEGURANÇA",
    label: "Freios a Disco",
    headlineText: "Disco Duplo",
    subtext: `${RATZA_DATA.specs.brakes}, com pneus ${RATZA_DATA.specs.tires}.`,
    cardTopPercent: 30,
    targetNormalized: { x: 0.485, y: 0.67 },
  },
  {
    id: "estrutura",
    badge: "05 • ROBUSTEZ",
    label: "Capacidade",
    numericValue: 150,
    unit: "kg",
    subtext: `Suporta ${RATZA_DATA.specs.maxLoad}, com quadro em ${RATZA_DATA.specs.frame.toLowerCase()}.`,
    cardTopPercent: 46,
    targetNormalized: { x: 0.546, y: 0.675 },
  },
];

const CANVAS_IMG_WIDTH = 1280;
const CANVAS_IMG_HEIGHT = 720;
const TOTAL_CANVAS_FRAMES = 50;
// Índice 0-based 2 = 3ª imagem (ezgif-frame-003.png). Frames 1 e 2 ficam limpos.
const START_FRAME_INDEX = 2;
const START_PROGRESS = START_FRAME_INDEX / (TOTAL_CANVAS_FRAMES - 1);

interface HeroCalloutsProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function HeroCallouts({ containerRef }: HeroCalloutsProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const linePathRef = useRef<SVGPathElement | null>(null);
  const startDotRef = useRef<SVGCircleElement | null>(null);
  const targetGroupRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const activeIndexRef = useRef(0);
  const isVisibleRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = mediaQuery.matches;
    const onChange = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
    };
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalScrollable = container.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);

      const visible = progress >= START_PROGRESS;
      if (visible !== isVisibleRef.current) {
        isVisibleRef.current = visible;
        setIsVisible(visible);
      }

      if (!visible) return;

      const calloutProgress = Math.min(
        Math.max((progress - START_PROGRESS) / (1 - START_PROGRESS), 0),
        1
      );

      const nextIndex = Math.min(
        HERO_CALLOUTS.length - 1,
        Math.max(0, Math.floor(calloutProgress * HERO_CALLOUTS.length))
      );

      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(updateFromScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  useEffect(() => {
    const updatePointer = () => {
      const overlay = overlayRef.current;
      const card = cardRef.current;
      const path = linePathRef.current;
      const startDot = startDotRef.current;
      const targetGroup = targetGroupRef.current;

      if (!overlay || !card || !path || !startDot || !targetGroup) return;

      if (window.innerWidth < 1024) {
        path.setAttribute("d", "");
        return;
      }

      const item = HERO_CALLOUTS[activeIndex];
      const vw = overlay.clientWidth;
      const vh = overlay.clientHeight;

      const scale = Math.max(vw / CANVAS_IMG_WIDTH, vh / CANVAS_IMG_HEIGHT);
      const drawW = CANVAS_IMG_WIDTH * scale;
      const drawH = CANVAS_IMG_HEIGHT * scale;
      const drawX = (vw - drawW) / 2;
      const drawY = (vh - drawH) / 2;

      const targetX = drawX + item.targetNormalized.x * drawW;
      const targetY = drawY + item.targetNormalized.y * drawH;

      const overlayRect = overlay.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();

      const startX = cardRect.left - overlayRect.left;
      const isAngledDown =
        item.id === "potencia" || item.id === "freios" || item.id === "estrutura";
      const startY =
        cardRect.top +
        cardRect.height * (isAngledDown ? 0.68 : 0.5) -
        overlayRect.top;

      const stubX = startX - 18;

      path.setAttribute(
        "d",
        `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${stubX.toFixed(
          1
        )} ${startY.toFixed(1)} L ${targetX.toFixed(1)} ${targetY.toFixed(1)}`
      );

      startDot.setAttribute("cx", startX.toFixed(1));
      startDot.setAttribute("cy", startY.toFixed(1));

      targetGroup.style.transform = `translate3d(${targetX.toFixed(
        1
      )}px, ${targetY.toFixed(1)}px, 0)`;
    };

    const startTime = performance.now();
    const syncDurationMs = prefersReducedMotionRef.current ? 40 : 540;
    let rafId = 0;

    const tick = (now: number) => {
      updatePointer();
      if (now - startTime < syncDurationMs) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", updatePointer, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updatePointer);
    };
  }, [activeIndex]);

  const jumpToCallout = (index: number) => {
    const container = containerRef.current;
    if (!container) return;

    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = container.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    const targetProgress =
      START_PROGRESS +
      ((index + 0.5) / HERO_CALLOUTS.length) * (1 - START_PROGRESS);
    const targetY = containerTop + totalScrollable * targetProgress;

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotionRef.current ? "auto" : "smooth",
    });
  };

  const activeItem = HERO_CALLOUTS[activeIndex];

  return (
    <>
      {/* Versão Desktop (lg+): card lateral direito + linha neon apontando para a scooter */}
      <div
        ref={overlayRef}
        className={`pointer-events-none absolute inset-0 z-20 hidden transition-opacity duration-300 motion-reduce:transition-none lg:block ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!isVisible}
        aria-label="Destaques da scooter na Hero"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <filter
              id="hero-callout-glow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            ref={linePathRef}
            d=""
            fill="none"
            stroke="#84f800"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#hero-callout-glow)"
            opacity="0.92"
          />
          <circle ref={startDotRef} r="3.5" fill="#84f800" />
        </svg>

        <div
          ref={targetGroupRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ willChange: "transform" }}
        >
          <span className="animate-hotspot-pulse absolute -inset-3 rounded-full border border-[#84f800] bg-[#84f800]/25" />
          <span className="relative block h-3.5 w-3.5 rounded-full border-2 border-black bg-[#84f800] shadow-[0_0_16px_#84f800,0_0_28px_rgba(132,248,0,0.95)]" />
        </div>

        <div
          ref={cardRef}
          className={`absolute right-10 xl:right-16 w-[275px] xl:w-[305px] transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isVisible ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{ top: `${activeItem.cardTopPercent}%` }}
        >
          <div
            key={`${activeItem.id}-${isVisible ? "on" : "off"}`}
            className="animate-word-fade-up relative rounded-2xl border border-[#84f800]/55 bg-zinc-950/80 p-4 xl:p-5 backdrop-blur-xl shadow-[0_0_35px_rgba(0,0,0,0.85),0_0_22px_rgba(132,248,0,0.16)]"
          >
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#84f800] shadow-[0_0_10px_#84f800]"
            />

            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#84f800]/35 bg-black/75 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#84f800]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#84f800]" />
              <span>{activeItem.badge}</span>
            </div>

            <div className="flex items-baseline gap-2">
              {activeItem.numericValue !== undefined ? (
                <p className="text-2xl xl:text-3xl font-extrabold tracking-tight text-white">
                  <span className="text-[#84f800] drop-shadow-[0_0_12px_rgba(132,248,0,0.45)]">
                    <AnimatedNumber
                      value={activeItem.numericValue}
                      duration={900}
                      triggerKey={`hero-${activeItem.id}-${isVisible}`}
                    />{" "}
                    {activeItem.unit}
                  </span>{" "}
                  <span className="text-lg xl:text-xl font-bold text-white">
                    {activeItem.label}
                  </span>
                </p>
              ) : (
                <p className="text-2xl xl:text-3xl font-extrabold tracking-tight text-[#84f800] drop-shadow-[0_0_12px_rgba(132,248,0,0.45)]">
                  {activeItem.headlineText}
                </p>
              )}
            </div>

            <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
              {activeItem.subtext}
            </p>

            <div
              className="mt-3.5 flex items-center gap-1.5 border-t border-zinc-800/80 pt-3"
              role="tablist"
              aria-label="Selecionar destaque na scooter"
            >
              {HERO_CALLOUTS.map((item, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Ver ${item.label}`}
                    onClick={() => jumpToCallout(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] ${
                      isSelected
                        ? "w-7 bg-[#84f800] shadow-[0_0_10px_#84f800]"
                        : "w-3 bg-zinc-700 hover:bg-[#84f800]/60"
                    }`}
                  />
                );
              })}
              <span className="ml-auto font-mono text-[10px] text-zinc-400">
                {activeIndex + 1}/{HERO_CALLOUTS.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Versão Mobile/Tablet (< lg): card compacto que aparece progressivamente ao rolar */}
      <div
        className={`pointer-events-none absolute inset-x-4 bottom-8 z-20 transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!isVisible}
      >
        <div
          key={`mob-${activeItem.id}-${isVisible ? "on" : "off"}`}
          className={`mx-auto max-w-sm rounded-2xl border border-[#84f800]/50 bg-zinc-950/85 p-4 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.9)] ${
            isVisible ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#84f800]">
              {activeItem.badge}
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              {activeIndex + 1}/{HERO_CALLOUTS.length}
            </span>
          </div>

          <p className="mt-1 text-xl font-extrabold text-white">
            {activeItem.numericValue !== undefined ? (
              <>
                <span className="text-[#84f800]">
                  {activeItem.numericValue} {activeItem.unit}
                </span>{" "}
                <span className="text-base font-bold">{activeItem.label}</span>
              </>
            ) : (
              <span className="text-[#84f800]">{activeItem.headlineText}</span>
            )}
          </p>

          <p className="mt-1 text-xs leading-relaxed text-zinc-300">
            {activeItem.subtext}
          </p>

          <div className="mt-3 flex items-center gap-1.5">
            {HERO_CALLOUTS.map((item, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={`mob-tab-${item.id}`}
                  type="button"
                  aria-label={`Ver ${item.label}`}
                  onClick={() => jumpToCallout(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isSelected ? "w-6 bg-[#84f800]" : "w-2.5 bg-zinc-700"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
