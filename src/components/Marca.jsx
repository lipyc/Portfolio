import { forwardRef } from "react";

// Traços desenhados à mão, como um lápis de cera sobre uma folha de contacto.
const TRACOS = {
  // círculo que não fecha bem e se sobrepõe no fim
  circulo:
    "M22 70 C8 40 52 9 108 8 C164 7 197 30 193 56 C189 84 136 95 88 93 C42 91 5 78 9 54 C13 33 46 19 82 15",
  // sublinhado com ligeira ondulação
  sublinhado: "M4 12 C40 6 80 15 120 9 C150 5 175 10 196 7",
};

const VIEWBOX = {
  circulo: "0 0 200 100",
  sublinhado: "0 0 200 20",
};

// Um SVG não estica só com inset: é preciso largura e altura explícitas.
// inset = "vertical horizontal" (valores negativos = a marca sai fora do elemento)
function caixa(inset) {
  const [v, h = v] = inset.trim().split(/\s+/);
  const fora = (x) => x.replace(/^-/, "");
  return {
    top: v,
    left: h,
    width: `calc(100% + 2 * ${fora(h)})`,
    height: `calc(100% + 2 * ${fora(v)})`,
  };
}

/**
 * SVG esticado sobre o elemento pai (que deve ter position: relative).
 * O path usa pathLength=1 para que o GSAP anime strokeDashoffset de 1 → 0.
 */
const Marca = forwardRef(function Marca(
  { tipo = "circulo", espessura = 3, inset = "-14%", className = "", desenhada = false },
  pathRef
) {
  return (
    <svg
      className={`marca marca--${tipo} ${className}`}
      viewBox={VIEWBOX[tipo]}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={tipo === "circulo" ? caixa(inset) : undefined}
    >
      <path
        ref={pathRef}
        d={TRACOS[tipo]}
        pathLength="1"
        strokeWidth={espessura}
        // intervalo ligeiramente maior que o traço: evita o ponto do remate redondo quando "apagado"
        style={{ strokeDasharray: "1 1.1", strokeDashoffset: desenhada ? 0 : 1 }}
      />
    </svg>
  );
});

export default Marca;
