import { usePreferencias } from "../lib/preferencias";

function Rodape() {
  const { t } = usePreferencias();
  return (
    <footer className="rodape">
      <span>© {new Date().getFullYear()} Rodrigo Simões</span>
      <a href="#inicio">{t.rodape.voltar}</a>
    </footer>
  );
}

export default Rodape;
