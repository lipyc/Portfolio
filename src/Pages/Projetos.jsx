import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaBehance, FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Marca from "../components/Marca";
import { CATEGORIAS, PROJETOS } from "../data/projetos";
import { gsap, Flip, ScrollTrigger, desenhar, prefersReducedMotion, useGSAP } from "../lib/gsap";
import "./Projetos.css";

const contar = (cat) => (cat === "tudo" ? PROJETOS.length : PROJETOS.filter((p) => p.categoria === cat).length);

function Projetos() {
  const raiz = useRef(null);
  const estadoFlip = useRef(null);
  const marcasFiltro = useRef({});
  const marcasFoto = useRef({});
  const origem = useRef(null);
  const [filtro, setFiltro] = useState("tudo");
  const [aberto, setAberto] = useState(null);

  // Revelação única: os fotogramas "revelam" quando a folha entra no ecrã.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const fotos = gsap.utils.toArray(".fotograma__img img");
      gsap.set(fotos, { filter: "grayscale(1) brightness(2.2) contrast(0.4)" });
      ScrollTrigger.batch(fotos, {
        start: "top 85%",
        once: true,
        onEnter: (lote) =>
          gsap.to(lote, {
            filter: "grayscale(0) brightness(1) contrast(1)",
            duration: 1.6,
            ease: "power2.out",
            stagger: 0.12,
          }),
      });
    },
    { scope: raiz }
  );

  // Filtro: guarda o estado antes de mudar e anima a reorganização com Flip.
  const escolherFiltro = (cat) => {
    if (cat === filtro) return;
    estadoFlip.current = {
      estado: Flip.getState(raiz.current.querySelectorAll(".fotograma")),
      altura: raiz.current.querySelector(".folha").offsetHeight,
    };
    setFiltro(cat);
  };

  useLayoutEffect(() => {
    CATEGORIAS.forEach(({ id }) => desenhar(marcasFiltro.current[id], { reverse: id !== filtro, duration: 0.45 }));

    const antes = estadoFlip.current;
    if (!antes) return;
    estadoFlip.current = null;
    if (prefersReducedMotion()) return;

    // Com absolute: true a grelha colapsa durante o Flip; animamos a altura
    // da antiga para a nova para a página não saltar.
    const folha = raiz.current.querySelector(".folha");
    const alturaNova = folha.offsetHeight;
    gsap.fromTo(
      folha,
      { height: antes.altura },
      { height: alturaNova, duration: 0.65, ease: "power3.inOut", clearProps: "height" }
    );

    Flip.from(antes.estado, {
      duration: 0.65,
      ease: "power3.inOut",
      absolute: true,
      scale: true,
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.5, delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.85, duration: 0.35 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filtro]);

  const abrir = (projeto, botao) => {
    origem.current = botao;
    setAberto(projeto);
  };

  return (
    <section id="projetos" className="secao projetos" ref={raiz}>
      <div className="secao__interior">
        <div className="projetos__topo">
          <h2 className="secao__titulo">Projetos</h2>

          <div className="projetos__filtros" role="group" aria-label="Filtrar projetos">
            {CATEGORIAS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filtro === id}
                onClick={() => escolherFiltro(id)}
              >
                {label} <span className="projetos__contagem">{contar(id)}</span>
                <Marca tipo="sublinhado" espessura={2.5} ref={(el) => (marcasFiltro.current[id] = el)} />
              </button>
            ))}
          </div>
        </div>

        <ul className="folha" aria-live="polite">
          {PROJETOS.map((p, i) => {
            const visivel = filtro === "tudo" || p.categoria === filtro;
            return (
              <li key={p.id} className={`fotograma${visivel ? "" : " fotograma--oculto"}`} data-flip-id={p.id}>
                <button
                  type="button"
                  className="fotograma__botao"
                  onClick={(e) => abrir(p, e.currentTarget)}
                  onMouseEnter={() => desenhar(marcasFoto.current[p.id])}
                  onMouseLeave={() => desenhar(marcasFoto.current[p.id], { reverse: true })}
                  onFocus={() => desenhar(marcasFoto.current[p.id])}
                  onBlur={() => desenhar(marcasFoto.current[p.id], { reverse: true })}
                >
                  <span className="fotograma__borda" aria-hidden="true">
                    <span>▸ {String(i + 1).padStart(2, "0")}</span>
                    <span>{CATEGORIAS.find((c) => c.id === p.categoria).label}</span>
                  </span>
                  <span className="fotograma__img">
                    <img src={p.img} alt="" loading="lazy" />
                    <Marca tipo="circulo" espessura={2.4} inset="-10% -8%" ref={(el) => (marcasFoto.current[p.id] = el)} />
                  </span>
                  <span className="fotograma__titulo">{p.titulo}</span>
                  <span className="fotograma__resumo">{p.resumo}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {aberto && (
        <Detalhe
          projeto={aberto}
          aoFechar={() => {
            setAberto(null);
            origem.current?.focus({ preventScroll: true });
          }}
        />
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
