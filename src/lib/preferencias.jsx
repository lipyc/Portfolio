import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { TEXTOS } from "../data/textos";

// Idioma e tema escolhidos por quem visita, guardados para a próxima visita.
// O index.html aplica-os antes do primeiro desenho para não haver um clarão.
const Preferencias = createContext(null);

const ler = (chave) => {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
};
const guardar = (chave, valor) => {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    /* modo privado: a escolha dura só esta visita */
  }
};

const idiomaInicial = () => {
  const guardado = ler("idioma");
  if (guardado === "pt" || guardado === "en") return guardado;
  return (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
};
const temaInicial = () => document.documentElement.dataset.tema === "escuro" ? "escuro" : "claro";

export function PreferenciasProvider({ children }) {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = idioma === "pt" ? "pt-PT" : "en";
    document.title = TEXTOS[idioma].meta.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", TEXTOS[idioma].meta.descricao);
  }, [idioma]);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", tema === "escuro" ? "#1C1D1F" : "#ECEDE8");
  }, [tema]);

  const trocarIdioma = useCallback(() => {
    setIdioma((atual) => {
      const novo = atual === "pt" ? "en" : "pt";
      guardar("idioma", novo);
      return novo;
    });
  }, []);

  // A luz acende ou apaga a partir do botão: um círculo que se abre sobre a página.
  const trocarTema = useCallback((origem) => {
    const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    guardar("tema", novo);
    const aplicar = () => flushSync(() => setTema(novo));
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduzido || !origem) return aplicar();

    const { left, top, width, height } = origem.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(() => {
        aplicar();
        document.documentElement.dataset.tema = novo;
      })
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
  }, []);

  const valor = useMemo(
    () => ({ idioma, tema, trocarIdioma, trocarTema, t: TEXTOS[idioma] }),
    [idioma, tema, trocarIdioma, trocarTema]
  );

  return <Preferencias.Provider value={valor}>{children}</Preferencias.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const usePreferencias = () => useContext(Preferencias);

/** Escolhe a versão de um valor bilingue ({ pt, en }); devolve o próprio valor se não for. */
// eslint-disable-next-line react-refresh/only-export-components
export const traduzir = (valor, idioma) =>
  valor && typeof valor === "object" && "pt" in valor ? valor[idioma] : valor;
