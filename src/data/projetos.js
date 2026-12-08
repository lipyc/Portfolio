import academico from "../assets/academico.png";
import portfolio from "../assets/portfolio.png";
import pixelframe from "../assets/Pixel&Frame.png";
import pavao from "../assets/pavao.webp";
import caramulo from "../assets/caramulo.webp";
import blueorange from "../assets/blueorange.webp";
import rs from "../assets/rS.png";
import malte from "../assets/malte.png";
import aGalhofa from "../assets/a_galhofa.webp";
import pataViva from "../assets/pata-viva.webp";
import dolceOnda from "../assets/dolce-onda.webp";
import agulhaFirme from "../assets/agulha-firme.webp";

export const CATEGORIAS = [
  { id: "tudo", label: "Tudo" },
  { id: "web", label: "Web" },
  { id: "fotografia", label: "Fotografia" },
  { id: "design", label: "Design" },
];

export const PROJETOS = [
  {
    id: "pata-viva",
    categoria: "web",
    titulo: "Pata Viva",
    resumo: "Site e marcações online para uma clínica veterinária com hotel e treino.",
    texto:
      "Site para uma clínica veterinária com hotel, formação e treino. Os clientes pedem marcações num assistente passo a passo com calendário de disponibilidade, e a equipa aceita ou recusa os pedidos num painel de administração. Os dados pessoais ficam protegidos por políticas de acesso no Supabase. Animações com transições entre páginas e serviços em scroll horizontal.",
    tech: ["React", "TypeScript", "Tailwind CSS", "GSAP", "Supabase"],
    img: pataViva,
    nota: "Na demo, os dados ficam só no teu browser e o painel de administração está aberto em /admin.",
    links: [{ label: "Ver demo", tipo: "demo", url: "/demos/pata-viva/" }],
  },
  {
    id: "dolce-onda",
    categoria: "web",
    titulo: "Dolce Onda",
    resumo: "Gelataria italiana à beira-mar, com um gelado em 3D e take-away.",
    texto:
      "Site para uma gelataria italiana artesanal. O hero tem um cone de gelado em 3D, as secções animam ao fazer scroll e há tema claro e escuro. No take-away, o cliente monta o gelado no site e o pedido segue para o Uber Eats para pagar.",
    tech: ["Three.js", "GSAP", "JavaScript", "HTML", "CSS"],
    img: dolceOnda,
    links: [{ label: "Ver demo", tipo: "demo", url: "/demos/dolce-onda/" }],
  },
  {
    id: "agulha-firme",
    categoria: "web",
    titulo: "Agulha Firme",
    resumo: "Loja de peluches de crochet feitos à mão, com simulador de personalização.",
    texto:
      "Site para uma marca de peluches de crochet feitos à mão. Tem uma galeria da coleção e um simulador onde se escolhe o modelo, a cor do fio e as iniciais a bordar, com pré-visualização. O pedido fica pronto a enviar por mensagem no Instagram.",
    tech: ["JavaScript", "HTML", "CSS"],
    img: agulhaFirme,
    links: [{ label: "Ver demo", tipo: "demo", url: "/demos/agulha-firme/" }],
  },
  {
    id: "viriatos",
    categoria: "web",
    titulo: "Viriatos Scouting",
    resumo: "Aplicação web e mobile de scouting para o Académico de Viseu.",
    texto:
      "Plataforma para análise de jogadores, relatórios técnicos e estatísticas avançadas, com dashboards e gestão de utilizadores.",
    tech: ["React", "Node.js", "PostgreSQL", "JavaScript", "HTML", "CSS"],
    img: academico,
    links: [
      { label: "Código do frontend", tipo: "github", url: "https://github.com/gilgraca/frontendPI4" },
      { label: "Código do backend", tipo: "github", url: "https://github.com/gilgraca/backendPI4" },
    ],
  },
  {
    id: "viriatos-site",
    categoria: "web",
    titulo: "Site promocional Viriatos Scouting",
    resumo: "Landing page responsiva para apresentar a aplicação Viriatos Scouting.",
    texto:
      "Landing page moderna e responsiva que apresenta a aplicação web e mobile Viriatos Scouting a clubes e treinadores.",
    tech: ["HTML", "CSS", "JavaScript"],
    img: academico,
    links: [{ label: "Ver código", tipo: "github", url: "https://github.com/gilgraca/sitepromocional" }],
  },
  {
    id: "pixel-frame",
    categoria: "web",
    titulo: "Pixel & Frame",
    resumo: "Plataforma de gestão e divulgação de propostas de emprego.",
    texto:
      "Liga estudantes e ex-estudantes, empresas, gestores de departamento e um administrador para gerir propostas de emprego num só sítio. Inclui autenticação, persistência em base de dados e permissões por perfil.",
    tech: ["React", "Node.js", "PostgreSQL", "Vite", "JavaScript"],
    img: pixelframe,
    nota: "Na demo, o servidor é simulado no browser: entra com uma das contas de teste (estudante, empresa, gestor ou admin) no ecrã de login.",
    links: [
      { label: "Ver demo", tipo: "demo", url: "/demos/pixel-frame/" },
      { label: "Ver código", tipo: "github", url: "https://github.com/lipyc/PI3_2025" },
    ],
  },
  {
    id: "portfolio",
    categoria: "web",
    titulo: "Portfolio",
    resumo: "Este site: uma folha de contacto com o meu trabalho.",
    texto:
      "Portfolio pessoal em React, com animações em GSAP inspiradas nas folhas de contacto da fotografia analógica.",
    tech: ["React", "Vite", "GSAP"],
    img: portfolio,
    links: [{ label: "Ver código", tipo: "github", url: "https://github.com/lipyc/Portfolio" }],
  },
  {
    id: "peacock",
    categoria: "fotografia",
    titulo: "Peacock",
    resumo: "Álbum fotográfico de um pavão.",
    texto: "Série de retratos de um pavão, com atenção à textura e à cor da plumagem.",
    tech: ["Lightroom", "Photoshop"],
    img: pavao,
    links: [{ label: "Ver no Behance", tipo: "behance", url: "https://www.behance.net/gallery/245182109/Peacock" }],
  },
  {
    id: "caramulo",
    categoria: "fotografia",
    titulo: "Caramulo 2k25",
    resumo: "Reportagem do Caramulo Motorfestival 2025.",
    texto: "Álbum do Caramulo Motorfestival de 2025: carros, pilotos e o ambiente da serra.",
    tech: ["Lightroom", "Photoshop"],
    img: caramulo,
    links: [{ label: "Ver no Behance", tipo: "behance", url: "https://www.behance.net/gallery/245183035/Caramulo2k25" }],
  },
  {
    id: "blue-orange",
    categoria: "fotografia",
    titulo: "Blue & Orange",
    resumo: "Fotografia urbana em teal and orange.",
    texto:
      "Álbum urbano editado na estética teal and orange, com um contraste cinematográfico entre tons frios e quentes.",
    tech: ["Lightroom", "Photoshop"],
    img: blueorange,
    links: [{ label: "Ver no Behance", tipo: "behance", url: "https://www.behance.net/gallery/245185921/Blue-Orange" }],
  },
  {
    id: "rs",
    categoria: "design",
    titulo: "RS",
    resumo: "Logotipo e manual de identidade pessoal.",
    texto:
      "Manual de identidade do meu logotipo pessoal: elementos abstratos num estilo urbano, com uma paleta curta e coerente.",
    tech: ["Illustrator", "Figma"],
    img: rs,
    links: [{ label: "Ver no Behance", tipo: "behance", url: "https://www.behance.net/gallery/245192491/RS-Logo-Design" }],
  },
  {
    id: "malte-verde",
    categoria: "design",
    titulo: "Malte Verde",
    resumo: "Identidade para uma marca de bebidas artesanais.",
    texto: "Logotipo e manual de identidade para a Malte Verde, marca de bebidas artesanais.",
    tech: ["Illustrator", "InDesign", "Figma"],
    img: malte,
    links: [
      {
        label: "Ver no Behance",
        tipo: "behance",
        url: "https://www.behance.net/gallery/235804835/Manual-de-identidade-Malte-Verde",
      },
    ],
  },
  {
    id: "a-galhofa",
    categoria: "design",
    titulo: "A Galhofa",
    resumo: "Manual de identidade de marca.",
    texto: "Manual de identidade para a marca A Galhofa: logotipo, cores, tipografia e regras de utilização.",
    tech: ["Illustrator", "Affinity Designer"],
    img: aGalhofa,
    links: [{ label: "Ver no Behance", tipo: "behance", url: "https://www.behance.net/gallery/258577433/A-galhofa" }],
  },
];
