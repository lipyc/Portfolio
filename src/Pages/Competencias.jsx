import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaFigma } from "react-icons/fa";
import { SiFlutter, SiPostgresql, SiGreensock } from "react-icons/si";
// As versões recentes do react-icons/si já não incluem marcas Adobe; os Tabler icons incluem.
import {
  TbBrandAdobe as SiAdobelightroom,
  TbBrandAdobeIllustrator as SiAdobeillustrator,
  TbBrandAdobeIndesign as SiAdobeindesign,
  TbBrandAdobePhotoshop as SiAdobephotoshop,
} from "react-icons/tb";
import "./Competencias.css";

const AREAS = [
  {
    area: "Frontend",
    ferramentas: [
      ["HTML", FaHtml5],
      ["CSS", FaCss3Alt],
      ["JavaScript", FaJs],
      ["React", FaReact],
      ["GSAP", SiGreensock],
    ],
  },
  { area: "Backend", ferramentas: [["Node.js", FaNodeJs]] },
  { area: "Mobile", ferramentas: [["Flutter", SiFlutter]] },
  { area: "Base de dados", ferramentas: [["PostgreSQL", SiPostgresql]] },
  {
    area: "Design",
    ferramentas: [
      ["Figma", FaFigma],
      ["Illustrator", SiAdobeillustrator],
      ["InDesign", SiAdobeindesign],
    ],
  },
  {
    area: "Fotografia",
    ferramentas: [
      ["Lightroom", SiAdobelightroom],
      ["Photoshop", SiAdobephotoshop],
    ],
  },
];

function Competencias() {
  return (
    <section id="competencias" className="secao competencias">
      <div className="secao__interior">
        <h2 className="secao__titulo">Competências</h2>
        <dl className="competencias__lista">
          {AREAS.map(({ area, ferramentas }) => (
            <div className="competencias__linha" key={area}>
              <dt>{area}</dt>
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
