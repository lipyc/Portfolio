import { useRef } from "react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaBehance } from "react-icons/fa";
import me from "../assets/me.webp";
import Marca from "../components/Marca";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { comMovimento } from "../lib/animacoes";
import "./Inicio.css";

const REDES = [
  { label: "GitHub", href: "https://github.com/lipyc", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rodrigo-ssim%C3%B5es/", Icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com/rodrigos.raw/", Icon: FaInstagram },
  { label: "Behance", href: "https://www.behance.net/notlipyc", Icon: FaBehance },
];

function Inicio() {
  const raiz = useRef(null);
  const circulo = useRef(null);

  // Sequência de entrada: o nome sobe, a foto revela-se como papel no
  // revelador e o lápis marca-a como a escolhida.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".inicio__nome", ".inicio__foto", ".inicio__intro"], { autoAlpha: 1 });
        gsap.set(circulo.current, { strokeDashoffset: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.15 });

        gsap.set(".inicio__nome", { autoAlpha: 1 });
        const split = SplitText.create(".inicio__nome", {
          type: "lines,chars",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 110,
              duration: 1,
              ease: "power4.out",
              stagger: 0.035,
            }),
        });

        tl.fromTo(
          ".inicio__foto",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.9 },
          0.2
        )
          .fromTo(
            ".inicio__foto img",
            { filter: "grayscale(1) brightness(2.4) contrast(0.35)" },
            { filter: "grayscale(0) brightness(1) contrast(1)", duration: 2.4, ease: "power2.out" },
            0.2
          )
          .to(circulo.current, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 1.7)
          .fromTo(
            ".inicio__intro > *",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7 },
            0.9
          );
        gsap.set(".inicio__intro", { autoAlpha: 1 });

        return () => split.revert();
      });

      // Ao sair do ecrã, a foto perde o foco e o nome fica para trás.
      comMovimento(() => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: true },
          })
          .to(".inicio__nome", { yPercent: 6, autoAlpha: 0.15 }, 0)
          .fromTo(".inicio__foto", { yPercent: 0, filter: "blur(0px)" }, { yPercent: -10, filter: "blur(10px)" }, 0)
          .to(".inicio__intro", { y: -40, autoAlpha: 0 }, 0);
      });
    },
    { scope: raiz }
  );

  return (
    <section id="inicio" className="inicio" ref={raiz}>
      <h1 className="inicio__nome">
        <span>Rodrigo</span> <span>Simões</span>
      </h1>

      <figure className="inicio__foto">
        <img src={me} alt="Retrato de Rodrigo Simões de óculos escuros" width="1200" height="1800" />
        <Marca tipo="circulo" espessura={2.6} inset="-9% -14%" ref={circulo} />
      </figure>

      <div className="inicio__intro">
        <p>
          Desenvolvo aplicações web, desenho identidades visuais e fotografo pessoas, carros e
          cidades. Formado em Tecnologias e Design de Multimédia, em Viseu.
        </p>
        <ul className="inicio__redes" aria-label="Redes">
          {REDES.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Inicio;
