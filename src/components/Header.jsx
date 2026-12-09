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

  // Secção ativa + cabeçalho invertido sobre os projetos (fundo escuro).
  // Só se medem inícios de secção: a dos projetos fica presa ao ecrã e o GSAP
  // só corrige a posição dos elementos que vêm depois dela, não os fins.
  useGSAP(() => {
    const comecou = {};
    const atualizar = () => {
      const atual = [...LINKS].reverse().find(({ id }) => comecou[id]);
      setAtivo(atual ? atual.id : null);
    };
    LINKS.forEach(({ id }) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 45%",
        end: "max",
        onToggle: (self) => {
          comecou[id] = self.isActive;
          atualizar();
        },
      });
    });

    const escuro = { projetos: false, contactos: false };
    ["projetos", "contactos"].forEach((id) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 60px",
        end: "max",
        onToggle: (self) => {
          escuro[id] = self.isActive;
          setEscuro(escuro.projetos && !escuro.contactos);
        },
      });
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
        <img src={logo} alt="Rodrigo Simões, voltar ao início" width="44" height="37" />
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
