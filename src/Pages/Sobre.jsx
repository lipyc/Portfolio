import { useRef } from "react";
import aboutImg from "../assets/about.webp";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { comMovimento, revelarTitulo } from "../lib/animacoes";
import { usePreferencias } from "../lib/preferencias";
import "./Sobre.css";

function Sobre() {
  const { t } = usePreferencias();
  const raiz = useRef(null);

  useGSAP(
    () => {
      comMovimento(() => {
        const desfazerTitulo = revelarTitulo(raiz.current.querySelector(".sobre__titulo"));

        // A foto é pousada na mesa com o scroll; termina quando a secção chega ao topo.
        gsap.from(".sobre__foto", {
          y: 90,
          rotation: -5,
          ease: "none",
          scrollTrigger: { trigger: raiz.current, start: "top bottom", end: "top 15%", scrub: 0.6 },
        });
        // e revela-se como papel no revelador, até ao fim, mesmo que o scroll pare a meio
        gsap.fromTo(
          ".sobre__foto img",
          { filter: "grayscale(1) brightness(2.3) contrast(0.35)" },
          {
            filter: "grayscale(0) brightness(1) contrast(1)",
            duration: 2.2,
            ease: "power2.out",
            clearProps: "filter",
            scrollTrigger: { trigger: ".sobre__foto", start: "top 80%", once: true },
          }
        );

        // O primeiro parágrafo ganha tinta palavra a palavra, ao ritmo da leitura.
        const abertura = SplitText.create(".sobre__abertura", { type: "words" });
        gsap.from(abertura.words, {
          opacity: 0.15,
          stagger: 0.1,
          ease: "none",
          // termina quando a secção chega ao topo, para nunca ficar a meio
          scrollTrigger: { trigger: raiz.current, start: "top 55%", end: "top 5%", scrub: true },
        });

        gsap.fromTo(
          ".sobre__texto > p:not(.sobre__abertura)",
          { autoAlpha: 0, y: 18, filter: "blur(6px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.12,
            duration: 0.8,
            clearProps: "filter",
            scrollTrigger: { trigger: ".sobre__abertura", start: "bottom 70%", once: true },
          }
        );

        return () => {
          desfazerTitulo();
          abertura.revert();
        };
      });
    },
    { scope: raiz }
  );

  return (
    <section id="sobre" className="secao sobre" ref={raiz}>
      <div className="secao__interior sobre__grelha">
        <h2 className="secao__titulo sobre__titulo">{t.sobre.titulo}</h2>

        <figure className="sobre__foto">
          <img
            src={aboutImg}
            alt={t.sobre.fotoAlt}
            width="1200"
            height="1800"
            loading="lazy"
          />
        </figure>

        <div className="sobre__texto">
          <p className="sobre__abertura">{t.sobre.abertura}</p>
          {t.sobre.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="sobre__interesses">{t.sobre.interesses}</p>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
