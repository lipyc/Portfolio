import { useEffect, useMemo, useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "../lib/gsap";
import { usePreferencias } from "../lib/preferencias";
import "./Galeria.css";

// Paginação do álbum, como uma revista: grupos de fotos em colunas de uma grelha de 12,
// com tamanhos e alturas diferentes. Os grupos repetem-se pela ordem até acabarem as fotos.
// desce = quanto a foto desce em relação à primeira do grupo.
const GRUPOS = [
  [{ col: "3 / 10" }],
  [{ col: "1 / -1", inteira: true }],
  [{ col: "2 / 6" }, { col: "8 / 12", desce: "16vh" }],
  [{ col: "5 / 9" }],
  [{ col: "1 / 5" }, { col: "6 / 9", desce: "12vh" }, { col: "10 / 13", desce: "4vh" }],
  [{ col: "7 / 12" }],
  [{ col: "2 / 8" }, { col: "9 / 12", desce: "22vh" }],
];

function paginar(fotos) {
  const linhas = [];
  let i = 0;
  let g = 0;
  while (i < fotos.length) {
    const grupo = GRUPOS[g % GRUPOS.length].slice(0, fotos.length - i);
    linhas.push(grupo.map((lugar) => ({ ...lugar, url: fotos[i], n: ++i })));
    g++;
  }
  return linhas;
}

/**
 * Galeria de um álbum de fotografia, num ecrã próprio com scroll.
 * A última foto fica presa e cresce até ocupar o ecrã inteiro.
 */
function Galeria({ titulo, fotos, aoFechar }) {
  const { t } = usePreferencias();
  const raiz = useRef(null);
  const fechar = useRef(null);
  const tl = useRef(null);
  const ultima = fotos.at(-1);
  const linhas = useMemo(() => paginar(fotos.slice(0, -1)), [fotos]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const scroller = raiz.current;

      tl.current = gsap
        .timeline()
        .from(scroller, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.7, ease: "power4.inOut" })
        .from(".galeria__topo > *", { autoAlpha: 0, y: 12, stagger: 0.06, duration: 0.5 }, 0.45);

      // Cada foto entra a focar, e as que não ocupam a largura toda deslizam a ritmos diferentes.
      gsap.utils.toArray(".galeria__foto", scroller).forEach((foto, i) => {
        const img = foto.querySelector("img");
        gsap.fromTo(
          img,
          { filter: "blur(14px)", scale: 1.06 },
          {
            filter: "blur(0px)",
            scale: 1,
            ease: "none",
            scrollTrigger: { scroller, trigger: foto, start: "top 100%", end: "top 55%", scrub: true },
          }
        );
        if (!foto.classList.contains("galeria__foto--inteira")) {
          gsap.fromTo(
            foto,
            { yPercent: 6 + (i % 3) * 4 },
            {
              yPercent: -(6 + (i % 3) * 4),
              ease: "none",
              scrollTrigger: { scroller, trigger: foto, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      });

      // A última foto cresce até ao ecrã inteiro.
      const fim = scroller.querySelector(".galeria__fim");
      gsap.fromTo(
        fim.querySelector(".galeria__fim-foto"),
        { width: "min(42vw, 30rem)", height: "min(56vh, 40rem)" },
        {
          width: "100vw",
          height: "100vh",
          ease: "power1.inOut",
          scrollTrigger: { scroller, trigger: fim, start: "top top", end: "bottom bottom", scrub: true },
        }
      );
    },
    { scope: raiz }
  );

  const sair = () => {
    if (!tl.current) return aoFechar();
    tl.current.timeScale(1.6).reverse().eventCallback("onReverseComplete", aoFechar);
  };

  useEffect(() => {
    fechar.current?.focus();
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const tecla = (e) => {
      if (e.key === "Escape") sair();
      if (e.key === "Tab") {
        const focaveis = raiz.current.querySelectorAll("button");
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

  const numero = (n) => String(n).padStart(2, "0");

  return (
    <div className="galeria" ref={raiz} role="dialog" aria-modal="true" aria-labelledby="galeria-titulo">
      <header className="galeria__topo">
        <h2 id="galeria-titulo">{titulo}</h2>
        <p className="galeria__total">{t.galeria.total(fotos.length)}</p>
        <button type="button" className="galeria__fechar" ref={fechar} onClick={sair}>
          {t.galeria.fechar}
        </button>
      </header>

      <div className="galeria__folha">
        {linhas.map((linha) => (
          <div className="galeria__linha" key={linha[0].n}>
            {linha.map(({ col, desce, inteira, url, n }) => (
              <figure
                key={n}
                className={`galeria__foto${inteira ? " galeria__foto--inteira" : ""}`}
                style={{ gridColumn: col, marginTop: desce }}
              >
                <img src={url} alt={t.galeria.alt(titulo, n)} loading={n <= 3 ? "eager" : "lazy"} decoding="async" />
                <figcaption>{numero(n)}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>

      <section className="galeria__fim">
        <div className="galeria__fim-palco">
          <figure className="galeria__fim-foto">
            <img src={ultima} alt={t.galeria.alt(titulo, fotos.length)} loading="lazy" decoding="async" />
          </figure>
        </div>
      </section>

      <footer className="galeria__saida">
        <button type="button" className="galeria__voltar" onClick={sair}>
          {t.galeria.voltar}
        </button>
      </footer>
    </div>
  );
}

export default Galeria;
