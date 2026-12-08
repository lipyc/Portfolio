import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contactos.css";

const EMAIL = "rodrigosamuel8@gmail.com";

function Contactos() {
  const formRef = useRef(null);
  const [copiado, setCopiado] = useState(false);
  const [estado, setEstado] = useState("parado"); // parado | a-enviar | enviado | erro

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const enviar = (e) => {
    e.preventDefault();
    setEstado("a-enviar");
    emailjs
      .sendForm("service_ipzgplm", "template_r7nb35m", formRef.current, "ttz8jw6MZyLc5FV-F")
      .then(
        () => {
          setEstado("enviado");
          formRef.current.reset();
        },
        () => setEstado("erro")
      );
  };

  return (
    <section id="contactos" className="secao contactos">
      <div className="secao__interior contactos__grelha">
        <div className="contactos__direto">
          <h2 className="secao__titulo">Vamos falar</h2>
          <p className="contactos__nota">
            Tem um projeto, uma vaga ou uma sessão fotográfica em mente? Escreva-me diretamente ou use
            o formulário.
          </p>
          <a className="contactos__email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button type="button" className="contactos__copiar" onClick={copiar}>
            {copiado ? "Email copiado" : "Copiar email"}
          </button>
          <span className="sr-only" aria-live="polite">
            {copiado ? "Email copiado para a área de transferência" : ""}
          </span>
        </div>

        <form ref={formRef} className="contactos__form" onSubmit={enviar}>
          <label>
            Nome
            <input type="text" name="from_name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="from_email" autoComplete="email" required />
          </label>
          <label>
            Assunto
            <input type="text" name="title" required />
          </label>
          <label>
            Mensagem
            <textarea name="message" rows="5" required />
          </label>

          <div className="contactos__acoes">
            <button type="submit" disabled={estado === "a-enviar"}>
              {estado === "a-enviar" ? "A enviar…" : "Enviar mensagem"}
            </button>
            <p className={`contactos__estado contactos__estado--${estado}`} role="status">
              {estado === "enviado" && "Mensagem enviada. Respondo em breve."}
              {estado === "erro" && "Não foi possível enviar a mensagem. Tente de novo ou escreva para o email ao lado."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contactos;
