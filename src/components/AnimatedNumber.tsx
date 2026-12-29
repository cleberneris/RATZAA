"use client";

import { useEffect, useRef } from "react";

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  /** Alterar essa chave reinicia a contagem ao trocar de etapa no storytelling */
  triggerKey?: string | number;
}

export default function AnimatedNumber({
  value,
  duration = 1200,
  triggerKey,
}: AnimatedNumberProps) {
  const elementRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Respeita prefers-reduced-motion exibindo o valor final imediatamente
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      el.textContent = String(value);
      return;
    }

    el.textContent = "0";
    let rafId = 0;
    let hasAnimated = false;

    const startAnimation = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      const startTime = performance.now();

      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.round(easeOut * value);
        el.textContent = String(current);

        if (progress < 1) {
          rafId = requestAnimationFrame(update);
        }
      };

      rafId = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, duration, triggerKey]);

  return <span ref={elementRef}>{value}</span>;
}
