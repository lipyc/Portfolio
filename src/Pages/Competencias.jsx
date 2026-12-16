import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaFigma } from "react-icons/fa";
import { SiFlutter, SiPostgresql, SiGreensock } from "react-icons/si";
// As versões recentes do react-icons/si já não incluem marcas Adobe; os Tabler icons incluem.
import {
  TbBrandAdobe as SiAdobelightroom,
  TbBrandAdobeIllustrator as SiAdobeillustrator,
  TbBrandAdobeIndesign as SiAdobeindesign,
  TbBrandAdobePhotoshop as SiAdobephotoshop,
} from "react-icons/tb";
import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { comMovimento, revelarTitulo } from "../lib/animacoes";
import { usePreferencias } from "../lib/preferencias";
import "./Competencias.css";

const AREAS = [
  {
    area: "frontend",
    ferramentas: [
      ["HTML", FaHtml5],
      ["CSS", FaCss3Alt],
      ["JavaScript", FaJs],
      ["React", FaReact],
      ["GSAP", SiGreensock],
    ],
  },
  { area: "backend", ferramentas: [["Node.js", FaNodeJs]] },
  { area: "mobile", ferramentas: [["Flutter", SiFlutter]] },
  { area: "dados", ferramentas: [["PostgreSQL", SiPostgresql]] },
  {
    area: "design",
    ferramentas: [
      ["Figma", FaFigma],
      ["Illustrator", SiAdobeillustrator],
      ["InDesign", SiAdobeindesign],
    ],
  },
  {
    area: "fotografia",
    ferramentas: [
      ["Lightroom", SiAdobelightroom],
      ["Photoshop", SiAdobephotoshop],
    ],
  },
];

function Competencias() {
  const { t } = usePreferencias();
  const raiz = useRef(null);

  // Cada linha da tabela é traçada a lápis e a área entra com ela.
  useGSAP(
    () => {
      comMovimento(() => {
        const desfazerTitulo = revelarTitulo(raiz.current.querySelector(".secao__titulo"));
        gsap.from(".competencias__lista", {
          "--traco": 0,
          ease: "none",
          scrollTrigger: { trigger: ".competencias__lista", start: "top 90%", end: "top 65%", scrub: 0.5 },
        });
        gsap.utils.toArray(".competencias__linha", raiz.current).forEach((linha) => {
          gsap
            .timeline({
              scrollTrigger: { trigger: linha, start: "top 92%", end: "bottom 70%", scrub: 0.5 },
            })
            .from(linha, { "--traco": 0, ease: "none" }, 0)
            .from(linha.querySelector("dt"), { xPercent: -12, autoAlpha: 0, ease: "power2.out" }, 0)
            .from(linha.querySelectorAll("li"), { y: 16, autoAlpha: 0, stagger: 0.08, ease: "power2.out" }, 0.1);
        });
        return desfazerTitulo;
      });
    },
    { scope: raiz }
  );

  return (
    <section id="competencias" className="secao competencias" ref={raiz}>
      <div className="secao__interior">
        <h2 className="secao__titulo">{t.competencias.titulo}</h2>
        <dl className="competencias__lista">
          {AREAS.map(({ area, ferramentas }) => (
            <div className="competencias__linha" key={area}>
              <dt>{t.competencias.areas[area]}</dt>
              <dd>
                <ul>
                  {ferramentas.map(([nome, Icon]) => (
                    <li key={nome}>
                      <Icon aria-hidden="true" />
                      {nome}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Competencias;
