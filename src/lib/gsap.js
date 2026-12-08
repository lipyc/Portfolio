import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Flip, SplitText, useGSAP);

// Curva usada em todo o site: rápida a sair, lenta a assentar.
gsap.defaults({ ease: "power3.out", duration: 0.8 });

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Desenha (ou apaga) uma marca de lápis. */
export function desenhar(path, { reverse = false, duration = 0.7, delay = 0 } = {}) {
  if (!path) return;
  if (prefersReducedMotion()) {
    gsap.set(path, { strokeDashoffset: reverse ? 1 : 0 });
    return;
  }
  return gsap.to(path, {
    strokeDashoffset: reverse ? 1 : 0,
    duration: reverse ? duration * 0.5 : duration,
    delay,
    ease: reverse ? "power2.in" : "power2.inOut",
    overwrite: true,
  });
}

export { gsap, ScrollTrigger, Flip, SplitText, useGSAP };
