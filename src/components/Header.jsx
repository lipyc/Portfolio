import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo-mark.png";
import Marca from "./Marca";
import { ScrollTrigger, desenhar, useGSAP } from "../lib/gsap";
import { usePreferencias } from "../lib/preferencias";
import "./Header.css";

const LINKS = [{ id: "sobre" }, { id: "competencias" }, { id: "projetos" }, { id: "contactos" }];

function Header() {
  const { idioma, t, tema, trocarIdioma, trocarTema } = usePreferencias();
  const c = t.cabecalho;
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
    // As secções Sobre, Competências e Contactos são montadas de novo ao mudar de idioma:
    // os gatilhos são recriados para seguirem os elementos novos.
  }, { dependencies: [idioma], revertOnUpdate: true });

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
        <img src={logo} alt={c.inicio} width="44" height="37" />
      </a>

      <div className="cabecalho__opcoes">
        <button type="button" className="cabecalho__idioma" aria-label={c.idioma} lang={c.idiomaLang} onClick={trocarIdioma}>
          {c.idiomaCurto}
        </button>
        <button
          type="button"
          className="cabecalho__tema"
          aria-label={tema === "escuro" ? c.temaClaro : c.temaEscuro}
          onClick={(e) => trocarTema(e.currentTarget)}
        >
          {/* um disco meio exposto: a metade clara roda para o lado da luz */}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path className="cabecalho__tema-metade" d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
          </svg>
        </button>
      </div>

      <button
        className="cabecalho__menu"
        aria-expanded={aberto}
        aria-controls="navegacao"
        onClick={() => setAberto((v) => !v)}
      >
        {aberto ? c.fechar : c.menu}
      </button>

      <nav id="navegacao" className="cabecalho__nav" aria-label={c.navegacao}>
        {LINKS.map(({ id }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={ativo === id ? "location" : undefined}
            onClick={() => setAberto(false)}
          >
            {c.links[id]}
            <Marca tipo="sublinhado" espessura={2.5} ref={(el) => (marcas.current[id] = el)} />
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
