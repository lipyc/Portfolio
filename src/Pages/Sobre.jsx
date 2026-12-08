import aboutImg from "../assets/about.webp";
import "./Sobre.css";

function Sobre() {
  return (
    <section id="sobre" className="secao sobre">
      <div className="secao__interior sobre__grelha">
        <h2 className="secao__titulo sobre__titulo">Sobre mim</h2>

        <figure className="sobre__foto">
          <img
            src={aboutImg}
            alt="Rodrigo sentado numa rocha com um vale verde e amarelo atrás"
            width="1200"
            height="1800"
            loading="lazy"
          />
        </figure>

        <div className="sobre__texto">
          <p className="sobre__abertura">
            Tenho 26 anos, sou de Viseu e licenciei-me em Tecnologias e Design de Multimédia no
            Instituto Politécnico de Viseu.
          </p>
          <p>
            Comecei como fotógrafo freelancer, em casamentos e ensaios. Foi aí que aprendi a olhar
            para os detalhes, a enquadrar e a perceber o que um cliente quer antes de o dizer. Hoje
            levo esse olhar para o design e para o código.
          </p>
          <p>
            Gosto de trabalhar em equipas multidisciplinares e de entregar soluções funcionais,
            escaláveis e bem estruturadas.
          </p>
          <p className="sobre__interesses">
            Fora do ecrã: fotografia, design, música, viagens e cultura, e qualquer tecnologia nova
            que valha a pena experimentar.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
