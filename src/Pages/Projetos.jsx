import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaBehance, FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Marca from "../components/Marca";
import { CATEGORIAS, PROJETOS } from "../data/projetos";
import { gsap, ScrollTrigger, desenhar, prefersReducedMotion, useGSAP } from "../lib/gsap";
import "./Projetos.css";

const contar = (cat) => (cat === "tudo" ? PROJETOS.length : PROJETOS.filter((p) => p.categoria === cat).length);
const nomeCategoria = (id) => CATEGORIAS.find((c) => c.id === id).label;

// Grelha de píxeis da transição (colunas × linhas)
const PIXEIS = { col: 16, lin: 9 };
const PIXEIS_MOBILE = { col: 8, lin: 12 };
// Distância de scroll por projeto, em % da altura do ecrã
const PASSO = 75;

function Projetos() {
  const raiz = useRef(null);
  const marcasFiltro = useRef({});
  const origem = useRef(null);
  const st = useRef(null);
  const mostrado = useRef(0);
  const alvo = useRef(0);
  const transicao = useRef(null);
  const [filtro, setFiltro] = useState("tudo");
  const [ativo, setAtivo] = useState(0);
  const [aberto, setAberto] = useState(null);
  const [estatico, setEstatico] = useState(() => prefersReducedMotion());
  const [grelha, setGrelha] = useState(PIXEIS);

  const lista = useMemo(
    () => (filtro === "tudo" ? PROJETOS : PROJETOS.filter((p) => p.categoria === filtro)),
    [filtro]
  );

  useEffect(() => {
    const mqMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 700px)");
    const atualizar = () => {
      setEstatico(mqMovimento.matches);
      setGrelha(mqMobile.matches ? PIXEIS_MOBILE : PIXEIS);
    };
    atualizar();
    mqMovimento.addEventListener("change", atualizar);
    mqMobile.addEventListener("change", atualizar);
    return () => {
      mqMovimento.removeEventListener("change", atualizar);
      mqMobile.removeEventListener("change", atualizar);
    };
  }, []);

  useEffect(() => {
    CATEGORIAS.forEach(({ id }) => desenhar(marcasFiltro.current[id], { reverse: id !== filtro, duration: 0.45 }));
  }, [filtro]);

  // Troca de projeto: os píxeis enchem o palco com a cor de spray do próximo
  // projeto, o projeto muda por baixo e os píxeis desfazem-se.
  const trocar = (novo) => {
    alvo.current = novo;
    if (transicao.current || novo === mostrado.current) return;
    const palco = raiz.current.querySelector(".parede__palco");
    const pixeis = palco.querySelectorAll(".pixeis i");
    const cor = getComputedStyle(palco.querySelectorAll(".cartaz")[novo]).getPropertyValue("--spray");
    gsap.set(pixeis, { backgroundColor: cor });
    transicao.current = gsap
      .timeline({
        onComplete: () => {
          transicao.current = null;
          if (alvo.current !== mostrado.current) trocar(alvo.current);
        },
      })
      .to(pixeis, { scale: 1, duration: 0.14, ease: "steps(2)", stagger: { amount: 0.26, from: "random" } })
      .call(() => {
        mostrado.current = alvo.current;
        setAtivo(alvo.current);
      })
      .to(pixeis, { scale: 0, duration: 0.14, ease: "steps(2)", stagger: { amount: 0.3, from: "random" } }, "+=0.04");
  };

  // A secção fica presa ao ecrã; o scroll escolhe o projeto.
  useGSAP(
    () => {
      transicao.current?.kill();
      transicao.current = null;
      mostrado.current = alvo.current = 0;
      setAtivo(0);
      gsap.set(raiz.current.querySelectorAll(".pixeis i"), { scale: 0 });
      if (estatico || lista.length < 2) return;

      const n = lista.length;
      st.current = ScrollTrigger.create({
        trigger: raiz.current,
        pin: true,
        start: "top top",
        end: () => `+=${(n - 1) * PASSO}%`,
        refreshPriority: 1, // antes dos gatilhos do cabeçalho, que dependem desta altura
        snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.45 }, delay: 0.08, ease: "power1.inOut" },
        onUpdate: (self) => {
          const i = Math.round(self.progress * (n - 1));
          if (i !== alvo.current) trocar(i);
        },
      });
      // Os gatilhos do cabeçalho foram criados antes deste: recalcula-os
      // com a altura extra que a secção presa acrescenta à página.
      const recalcular = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(recalcular);
        st.current = null;
      };
    },
    { scope: raiz, dependencies: [lista, estatico], revertOnUpdate: true }
  );

  // Ao entrar um projeto: o cartaz é colado na parede e o título é pintado.
  useGSAP(
    () => {
      if (estatico) return;
      const cartaz = raiz.current.querySelectorAll(".cartaz")[ativo];
      if (!cartaz) return;
      gsap
        .timeline()
        .fromTo(
          cartaz.querySelector(".cartaz__poster"),
          { scale: 1.08, rotate: -4, autoAlpha: 0 },
          { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.45, ease: "back.out(2)" }
        )
        .fromTo(
          cartaz.querySelector(".cartaz__titulo"),
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power2.inOut" },
          0.1
        )
        .fromTo(
          cartaz.querySelectorAll(".cartaz__info > *"),
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.35 },
          0.25
        );
    },
    { scope: raiz, dependencies: [ativo, lista, estatico] }
  );

  const escolherFiltro = (cat) => {
    if (cat === filtro) return;
    // volta ao início da secção antes de trocar a sequência
    if (st.current) window.scrollTo({ top: st.current.start, behavior: "instant" });
    setFiltro(cat);
  };

  // Barra de níveis: salta para um projeto
  const saltar = (i) => {
    if (!st.current) return;
    const { start, end } = st.current;
    window.scrollTo({ top: start + ((end - start) * i) / (lista.length - 1) });
  };

  const abrir = (projeto, botao) => {
    origem.current = botao;
    setAberto(projeto);
  };

  return (
    <section
      id="projetos"
      className={`projetos parede${estatico ? " parede--estatica" : ""}`}
      ref={raiz}
      aria-roledescription="sequência de projetos"
    >
      <div className="parede__topo">
        <h2 className="secao__titulo">Projetos</h2>

        <div className="projetos__filtros" role="group" aria-label="Filtrar projetos">
          {CATEGORIAS.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filtro === id} onClick={() => escolherFiltro(id)}>
              {label} <span className="projetos__contagem">{contar(id)}</span>
              <Marca tipo="sublinhado" espessura={2.5} ref={(el) => (marcasFiltro.current[id] = el)} />
            </button>
          ))}
        </div>
      </div>

      <div className="parede__palco">
        <ol className="parede__lista">
          {lista.map((p, i) => {
            const visivel = estatico || i === ativo;
            return (
              <li
                key={p.id}
                className={`cartaz cartaz--${p.categoria}${visivel ? " cartaz--ativo" : ""}`}
                aria-hidden={!visivel}
                inert={!visivel}
                style={{ "--rodar": `${[-1.6, 1.2, -0.6, 1.8][i % 4]}deg` }}
              >
                <figure className="cartaz__poster">
                  <img src={p.img} alt="" loading={i < 2 ? "eager" : "lazy"} />
                </figure>

                <h3 className={`cartaz__titulo${p.titulo.length > 18 ? " cartaz__titulo--longo" : ""}`}>
                  {p.titulo}
                </h3>

                <div className="cartaz__info">
                  <span className="cartaz__autocolante">{nomeCategoria(p.categoria)}</span>
                  <p className="cartaz__resumo">{p.resumo}</p>
                  <button type="button" className="cartaz__abrir" onClick={(e) => abrir(p, e.currentTarget)}>
                    Ver projeto
                  </button>
                </div>
              </li>
            );
          })}
        </ol>

        {!estatico && (
          <div
            className="pixeis"
            aria-hidden="true"
            style={{ "--col": grelha.col, "--lin": grelha.lin }}
          >
            {Array.from({ length: grelha.col * grelha.lin }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        )}
      </div>

      {!estatico && lista.length > 1 && (
        <nav className="niveis" aria-label="Escolher projeto">
          <div className="niveis__blocos">
            {lista.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={`niveis__bloco${i <= ativo ? " niveis__bloco--feito" : ""}`}
                aria-label={`Ir para ${p.titulo}`}
                aria-current={i === ativo ? "true" : undefined}
                onClick={() => saltar(i)}
              />
            ))}
          </div>
          <span className="niveis__contador" aria-live="polite">
            <span className="sr-only">Projeto </span>
            {String(ativo + 1).padStart(2, "0")}
            <span aria-hidden="true">/</span>
            <span className="sr-only"> de </span>
            {String(lista.length).padStart(2, "0")}
          </span>
        </nav>
      )}

      {/* Fora da secção: enquanto está presa ao ecrã, a secção cria o seu próprio contexto de camadas */}
      {aberto &&
        createPortal(
          <Detalhe
            projeto={aberto}
            aoFechar={() => {
              setAberto(null);
              origem.current?.focus({ preventScroll: true });
            }}
          />,
          document.body
        )}
    </section>
  );
}

function Detalhe({ projeto, aoFechar }) {
  const fundo = useRef(null);
  const painel = useRef(null);
  const fechar = useRef(null);
  const tl = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    tl.current = gsap
      .timeline()
      .from(fundo.current, { autoAlpha: 0, duration: 0.3, ease: "none" })
      .from(painel.current, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.6, ease: "power4.inOut" }, 0)
      .from(
        painel.current.querySelector("img"),
        { filter: "grayscale(1) brightness(2.2) contrast(0.4)", duration: 1.4, ease: "power2.out" },
        0.3
      )
      .from(painel.current.querySelectorAll(".detalhe__info > *"), { autoAlpha: 0, y: 12, stagger: 0.06, duration: 0.5 }, 0.35);
  });

  const sair = () => {
    if (!tl.current) return aoFechar();
    tl.current.timeScale(1.8).reverse().eventCallback("onReverseComplete", aoFechar);
  };

  useEffect(() => {
    fechar.current?.focus();
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const tecla = (e) => {
      if (e.key === "Escape") sair();
      // mantém o foco dentro do painel
      if (e.key === "Tab") {
        const focaveis = painel.current.querySelectorAll("a, button");
        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro.focus();
        }
      }
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", tecla);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="detalhe" ref={fundo} onClick={sair}>
      <div
        className="detalhe__painel"
        ref={painel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detalhe-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="detalhe__fechar" ref={fechar} onClick={sair}>
          Fechar
        </button>
        <div className="detalhe__img">
          <img src={projeto.img} alt={`Imagem do projeto ${projeto.titulo}`} />
        </div>
        <div className="detalhe__info">
          <h3 id="detalhe-titulo">{projeto.titulo}</h3>
          <p>{projeto.texto}</p>
          <p className="detalhe__tech">Feito com {formatarLista(projeto.tech)}.</p>
          {projeto.nota && <p className="detalhe__nota">{projeto.nota}</p>}
          {projeto.links.length > 0 && (
            <div className="detalhe__links">
              {projeto.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  className={l.tipo === "demo" ? "detalhe__link--demo" : undefined}
                  {...(l.tipo === "demo" ? {} : { target: "_blank", rel: "noreferrer" })}
                >
                  {l.tipo === "github" && <FaGithub aria-hidden="true" />}
                  {l.tipo === "behance" && <FaBehance aria-hidden="true" />}
                  {l.label}
                  {l.tipo === "demo" && <FiArrowUpRight aria-hidden="true" />}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const formatarLista = (itens) =>
  new Intl.ListFormat("pt-PT", { style: "long", type: "conjunction" }).format(itens);

export default Projetos;
