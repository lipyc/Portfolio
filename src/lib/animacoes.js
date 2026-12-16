import { gsap, SplitText } from "./gsap";

/**
 * Corre as animações de scroll só para quem não pediu movimento reduzido.
 * Devolve o contexto do matchMedia para o useGSAP limpar ao desmontar.
 */
export function comMovimento(fn) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", fn);
  return mm;
}

/** O título de secção sobe letra a letra, por trás de uma máscara, quando entra no ecrã. */
export function revelarTitulo(titulo) {
  const split = SplitText.create(titulo, {
    type: "lines,chars",
    mask: "lines",
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.chars, {
        yPercent: 110,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.025,
        scrollTrigger: { trigger: titulo, start: "top 85%", once: true },
      }),
  });
  return () => split.revert();
}
