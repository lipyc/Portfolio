import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaBehance, FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Galeria from "../components/Galeria";
import Marca from "../components/Marca";
import { galeriaDe } from "../data/galerias";
import { CATEGORIAS, PROJETOS } from "../data/projetos";
import { gsap, ScrollTrigger, desenhar, prefersReducedMotion, useGSAP } from "../lib/gsap";
import { traduzir, usePreferencias } from "../lib/preferencias";
import "./Projetos.css";

const contar = (cat) => (cat === "tudo" ? PROJETOS.length : PROJETOS.filter((p) => p.categoria === cat).length);

// Distância de scroll por projeto, em % da altura do ecrã
const PASSO = 70;
// Quantos projetos ficam visíveis de cada lado do que está em foco
const ALCANCE = 3;

// Posição de cada imagem em função da distância (d) ao plano de foco.
// d < 0: já passou, vem na direção de quem vê e desfoca por estar perto demais.
// d > 0: espera ao fundo, desfocada por estar longe.
function posicaoImagem(d) {
  const a = Math.abs(d);
  if (d < 0) {
    return {
      x: d * -4, // %
      y: d * -2,
      z: a * 520,
      rodar: 0,
      blur: Math.min(a * 16, 24),
      opacidade: Math.max(0, 1 - a * 1.25),
    };
  }
  return {
    x: d * 30,
    y: d * -13,
    z: d * -420,
    rodar: Math.min(d, 1) * -14,
    blur: Math.min(d * 6, 18),
    opacidade: Math.max(0, 1 - d * 0.24),
  };
}

function Projetos() {
  const { idioma, t } = usePreferencias();
  const tr = (valor) => traduzir(valor, idioma);
  const raiz = useRef(null);
  const marcasFiltro = useRef({});
  const origem = useRef(null);
  const st = useRef(null);
  const ativoRef = useRef(0);
  const voltar = useRef(false);
  const [filtro, setFiltro] = useState("tudo");
  const [ativo, setAtivo] = useState(0);
  const [aberto, setAberto] = useState(null);
  const [galeria, setGaleria] = useState(null);
  const origemGaleria = useRef(null);
  const [estatico, setEstatico] = useState(() => prefersReducedMotion());

  const lista = useMemo(
    () => (filtro === "tudo" ? PROJETOS : PROJETOS.filter((p) => p.categoria === filtro)),
    [filtro]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setEstatico(mq.matches);
    mq.addEventListener("change", atualizar);
    return () => mq.removeEventListener("change", atualizar);
  }, []);

  useEffect(() => {
    CATEGORIAS.forEach(({ id }) => desenhar(marcasFiltro.current[id], { reverse: id !== filtro, duration: 0.45 }));
  }, [filtro]);

  // A secção fica presa ao ecrã e o scroll move o plano de foco pela pilha de projetos.
  useGSAP(
    () => {
      ativoRef.current = 0;
      setAtivo(0);
      if (estatico) return;

      const n = lista.length;
      const imagens = gsap.utils.toArray(".foco__imagem", raiz.current);
      const titulos = gsap.utils.toArray(".foco__titulo", raiz.current);
      const coluna = raiz.current.querySelector(".foco__titulos");

      // centro de cada título na coluna (os títulos longos ocupam duas linhas)
      let centros = [];
      const medir = () => {
        let topo = 0;
        const espaco = parseFloat(getComputedStyle(coluna).rowGap) || 0;
        centros = titulos.map((t) => {
          const h = t.offsetHeight;
          const c = topo + h / 2;
          topo += h + espaco;
          return c;
        });
      };
      const centroEm = (p) => {
        const a = Math.floor(p);
        const b = Math.min(a + 1, n - 1);
        return centros[a] + (centros[b] - centros[a]) * (p - a);
      };

      const desenharEm = (p) => {
        imagens.forEach((el, i) => {
          const d = i - p;
          if (Math.abs(d) > ALCANCE + 0.5) {
            el.style.visibility = "hidden";
            return;
          }
          const { x, y, z, rodar, blur, opacidade } = posicaoImagem(d);
          el.style.visibility = opacidade > 0.01 ? "visible" : "hidden";
          el.style.transform = `translate3d(${x}%, ${y}%, ${z}px) rotateY(${rodar}deg)`;
          el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
          el.style.opacity = opacidade;
          el.style.zIndex = 100 - Math.round(d * 10);
        });
        const centro = centroEm(p);
        titulos.forEach((el, i) => {
          const d = i - p;
          const a = Math.abs(d);
          if (a > ALCANCE + 0.5) {
            el.style.visibility = "hidden";
            return;
          }
          el.style.visibility = "visible";
          el.style.transform = `translateY(${(centros[i] - centro).toFixed(1)}px)`;
          el.style.filter = a > 0.08 ? `blur(${Math.min(a * 3.2, 9).toFixed(1)}px)` : "none";
          el.style.opacity = Math.max(0, 1 - a * 0.3);
        });
        const novo = Math.round(p);
        if (novo !== ativoRef.current) {
          ativoRef.current = novo;
          setAtivo(novo);
        }
      };

      medir();
      const estado = { p: 0 };
      desenharEm(0);
      if (n < 2) return;

      const tween = gsap.to(estado, {
        p: n - 1,
        ease: "none",
        onUpdate: () => desenharEm(estado.p),
        scrollTrigger: {
          trigger: raiz.current,
          pin: true,
          start: "top top",
          end: () => `+=${(n - 1) * PASSO}%`,
          scrub: 0.6,
          refreshPriority: 1, // antes dos gatilhos do cabeçalho, que dependem desta altura
          snap: { snapTo: 1 / (n - 1), inertia: false, duration: { min: 0.25, max: 0.6 }, delay: 0.1, ease: "power2.inOut" },
          onRefresh: () => {
            medir();
            desenharEm(estado.p);
          },
        },
      });
      st.current = tween.scrollTrigger;
      // Os gatilhos do cabeçalho foram criados antes deste: recalcula-os
      // com a altura extra que a secção presa acrescenta à página.
      const recalcular = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        // depois de trocar o filtro, começa no primeiro projeto da nova sequência
        if (voltar.current && st.current) {
          voltar.current = false;
          window.scrollTo({ top: st.current.start, behavior: "instant" });
        }
      });
      return () => {
        cancelAnimationFrame(recalcular);
        st.current = null;
      };
    },
    { scope: raiz, dependencies: [lista, estatico], revertOnUpdate: true }
  );

  // O texto do projeto em foco entra a focar, como a imagem.
  useGSAP(
    () => {
      if (estatico) return;
      gsap.fromTo(
        raiz.current.querySelectorAll(".foco__info > *"),
        { autoAlpha: 0, filter: "blur(8px)" },
        { autoAlpha: 1, filter: "blur(0px)", duration: 0.5, stagger: 0.06, ease: "power2.out", clearProps: "filter" }
      );
    },
    { scope: raiz, dependencies: [ativo, lista, estatico] }
  );

  const escolherFiltro = (cat) => {
    if (cat === filtro) return;
    // volta ao início da secção antes de trocar a sequência
    if (st.current) {
      window.scrollTo({ top: st.current.start, behavior: "instant" });
      voltar.current = true;
    }
    setFiltro(cat);
  };

  // Leva o plano de foco até um projeto
  const saltar = (i) => {
    if (!st.current || lista.length < 2) return;
    const { start, end } = st.current;
    window.scrollTo({ top: start + ((end - start) * i) / (lista.length - 1) });
  };

  const abrir = (projeto, botao) => {
    origem.current = botao;
    setAberto(projeto);
  };

  const verGaleria = (projeto, botao) => {
    origemGaleria.current = botao;
    setGaleria(projeto);
  };

  const atual = lista[ativo] ?? lista[0];

  return (
    <section id="projetos" className={`projetos foco${estatico ? " foco--estatico" : ""}`} ref={raiz}>
      <div className="foco__topo">
        <h2 className="secao__titulo">{t.projetos.titulo}</h2>

        <div className="projetos__filtros" role="group" aria-label={t.projetos.filtrar}>
          {CATEGORIAS.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filtro === id} onClick={() => escolherFiltro(id)}>
              {tr(label)} <span className="projetos__contagem">{contar(id)}</span>
              <Marca tipo="sublinhado" espessura={2.5} ref={(el) => (marcasFiltro.current[id] = el)} />
            </button>
          ))}
        </div>
      </div>

      {estatico ? (
        <ul className="foco__grelha">
          {lista.map((p) => (
            <li key={p.id} className="foco__cartao">
              <img src={p.img} alt="" loading="lazy" />
              <h3>{tr(p.titulo)}</h3>
              <p>{tr(p.resumo)}</p>
              <div className="foco__acoes">
                <button type="button" className="foco__abrir" onClick={(e) => abrir(p, e.currentTarget)}>
                  {t.projetos.ver}
                </button>
                {galeriaDe(p.id) && (
                  <button type="button" className="foco__galeria" onClick={(e) => verGaleria(p, e.currentTarget)}>
                    {t.galeria.ver}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="foco__palco">
          <div className="foco__imagens" aria-hidden="true">
            {lista.map((p, i) => (
              <div
                key={p.id}
                className={`foco__imagem${i === ativo ? " foco__imagem--ativa" : ""}`}
                onClick={(e) =>
                  i === ativo ? abrir(p, raiz.current.querySelector(".foco__abrir") ?? e.currentTarget) : saltar(i)
                }
              >
                <img src={p.img} alt="" loading={i < 3 ? "eager" : "lazy"} decoding="async" />
                <span className="foco__af" />
              </div>
            ))}
          </div>

          <ol className="foco__titulos" aria-label={t.projetos.escolher}>
            {lista.map((p, i) => (
              <li key={p.id} className="foco__titulo">
                <button
                  type="button"
                  aria-current={i === ativo ? "true" : undefined}
                  className={tr(p.titulo).length > 18 ? "foco__titulo--longo" : undefined}
                  onClick={(e) => (i === ativo ? abrir(p, e.currentTarget) : saltar(i))}
                >
                  {tr(p.titulo)}
                </button>
              </li>
            ))}
          </ol>

          <div className="foco__info" aria-live="polite">
            <p className="foco__resumo">{tr(atual.resumo)}</p>
            <div className="foco__acoes">
              <button type="button" className="foco__abrir" onClick={(e) => abrir(atual, e.currentTarget)}>
                {t.projetos.ver}
              </button>
              {galeriaDe(atual.id) && (
                <button type="button" className="foco__galeria" onClick={(e) => verGaleria(atual, e.currentTarget)}>
                  {t.galeria.ver}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fora da secção: enquanto está presa ao ecrã, a secção cria o seu próprio contexto de camadas */}
      {aberto &&
        createPortal(
          <Detalhe
            projeto={aberto}
            aoVerGaleria={() => {
              // a galeria substitui o detalhe; ao fechar, o foco volta ao botão que abriu o detalhe
              setAberto(null);
              verGaleria(aberto, origem.current);
            }}
            aoFechar={() => {
              setAberto(null);
              origem.current?.focus({ preventScroll: true });
            }}
          />,
          document.body
        )}
      {galeria &&
        createPortal(
          <Galeria
            titulo={traduzir(galeria.titulo, idioma)}
            fotos={galeriaDe(galeria.id)}
            aoFechar={() => {
              setGaleria(null);
              origemGaleria.current?.focus({ preventScroll: true });
            }}
          />,
          document.body
        )}
    </section>
  );
}

function Detalhe({ projeto, aoFechar, aoVerGaleria }) {
  const { idioma, t } = usePreferencias();
  const tr = (valor) => traduzir(valor, idioma);
  const lista = new Intl.ListFormat(t.projetos.locale, { style: "long", type: "conjunction" }).format(projeto.tech);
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
      .fromTo(
        painel.current.querySelector("img"),
        { filter: "grayscale(1) brightness(2.2) contrast(0.4)" },
        { filter: "grayscale(0) brightness(1) contrast(1)", duration: 1.4, ease: "power2.out" },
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
          {t.projetos.fechar}
        </button>
        <div className="detalhe__img">
          <img src={projeto.img} alt={t.projetos.imagem(tr(projeto.titulo))} />
        </div>
        <div className="detalhe__info">
          <h3 id="detalhe-titulo">{tr(projeto.titulo)}</h3>
          <p>{tr(projeto.texto)}</p>
          <p className="detalhe__tech">{t.projetos.feitoCom(lista)}</p>
          {projeto.nota && <p className="detalhe__nota">{tr(projeto.nota)}</p>}
          {(projeto.links.length > 0 || galeriaDe(projeto.id)) && (
            <div className="detalhe__links">
              {galeriaDe(projeto.id) && (
                <button type="button" className="detalhe__link--demo" onClick={aoVerGaleria}>
                  {t.galeria.ver}
                </button>
              )}
              {projeto.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  className={l.tipo === "demo" ? "detalhe__link--demo" : undefined}
                  {...(l.tipo === "demo" ? {} : { target: "_blank", rel: "noreferrer" })}
                >
                  {l.tipo === "github" && <FaGithub aria-hidden="true" />}
                  {l.tipo === "behance" && <FaBehance aria-hidden="true" />}
                  {tr(l.label)}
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

export default Projetos;
