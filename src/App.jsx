import { useEffect } from "react";
import { ScrollTrigger } from "./lib/gsap";
import { usePreferencias } from "./lib/preferencias";
import Header from "./components/Header";
import Inicio from "./Pages/Inicio";
import Sobre from "./Pages/Sobre";
import Competencias from "./Pages/Competencias";
import Projetos from "./Pages/Projetos";
import Contactos from "./Pages/Contactos";
import Rodape from "./components/Rodape";

function App() {
  const { idioma, t } = usePreferencias();

  // Os textos mudam de tamanho com o idioma: volta a medir as posições do scroll.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [idioma]);

  return (
    <>
      <a className="saltar" href="#conteudo">
        {t.saltar}
      </a>
      <Header />
      <main id="conteudo">
        <Inicio />
        <Sobre key={`sobre-${idioma}`} />
        <Competencias key={`competencias-${idioma}`} />
        {/* o GSAP envolve a secção presa num espaçador; este div mantém estável a estrutura que o React conhece */}
        <div>
          <Projetos />
        </div>
        <Contactos key={`contactos-${idioma}`} />
      </main>
      <Rodape />
    </>
  );
}

export default App;
