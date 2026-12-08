import "./lib/gsap";
import Header from "./components/Header";
import Inicio from "./Pages/Inicio";
import Sobre from "./Pages/Sobre";
import Competencias from "./Pages/Competencias";
import Projetos from "./Pages/Projetos";
import Contactos from "./Pages/Contactos";
import Rodape from "./components/Rodape";

function App() {
  return (
    <>
      <a className="saltar" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Inicio />
        <Sobre />
        <Competencias />
        <Projetos />
        <Contactos />
      </main>
      <Rodape />
    </>
  );
}

export default App;
