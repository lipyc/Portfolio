import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo-mark.png";
import Marca from "./Marca";
import { ScrollTrigger, desenhar, useGSAP } from "../lib/gsap";
import "./Header.css";

const LINKS = [
  { id: "sobre", label: "Sobre" },
  { id: "competencias", label: "Competências" },
  { id: "projetos", label: "Projetos" },
  { id: "contactos", label: "Contactos" },
];

function Header() {
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(null);
  const [escuro, setEscuro] = useState(false);
  const marcas = useRef({});

  // Secção ativa + cabeçalho invertido sobre a folha de contacto (fundo escuro)
  useGSAP(() => {
    LINKS.forEach(({ id }) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) setAtivo(id);
          else setAtivo((atual) => (atual === id ? null : atual));
        },
      });
    });
    ScrollTrigger.create({
      trigger: "#projetos",
      start: "top 60px",
      end: "bottom 60px",
      onToggle: (self) => setEscuro(self.isActive),
    });
  });

  useEffect(() => {
    LINKS.forEach(({ id }) => desenhar(marcas.current[id], { reverse: id !== ativo, duration: 0.5 }));
  }, [ativo]);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  return (
    <header className={`cabecalho${escuro ? " cabecalho--escuro" : ""}${aberto ? " cabecalho--aberto" : ""}`}>
      <a href="#inicio" className="cabecalho__marca" onClick={() => setAberto(false)}>
        <img src={logo} alt="" width="34" height="28" />
        <span>Rodrigo Simões</span>
      </a>

      <button
        className="cabecalho__menu"
        aria-expanded={aberto}
        aria-controls="navegacao"
        onClick={() => setAberto((v) => !v)}
      >
        {aberto ? "Fechar" : "Menu"}
      </button>

      <nav id="navegacao" className="cabecalho__nav" aria-label="Principal">
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={ativo === id ? "location" : undefined}
            onClick={() => setAberto(false)}
          >
            {label}
            <Marca tipo="sublinhado" espessura={2.5} ref={(el) => (marcas.current[id] = el)} />
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
