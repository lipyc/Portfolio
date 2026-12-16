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
  { id: "tudo", label: { pt: "Tudo", en: "All" } },
  { id: "web", label: "Web" },
  { id: "fotografia", label: { pt: "Fotografia", en: "Photography" } },
  { id: "design", label: "Design" },
];

export const PROJETOS = [
  {
    id: "pata-viva",
    categoria: "web",
    titulo: "Pata Viva",
    resumo: { pt: "Site e marcações online para uma clínica veterinária com hotel e treino.", en: "Website and online booking for a vet clinic with boarding and training." },
    texto:
      { pt: "Site para uma clínica veterinária com hotel, formação e treino. Os clientes pedem marcações num assistente passo a passo com calendário de disponibilidade, e a equipa aceita ou recusa os pedidos num painel de administração. Os dados pessoais ficam protegidos por políticas de acesso no Supabase. Animações com transições entre páginas e serviços em scroll horizontal.", en: "Website for a vet clinic with boarding, courses and training. Clients request appointments in a step-by-step wizard with an availability calendar, and the team accepts or declines them in an admin panel. Personal data is protected by access policies in Supabase. Animated page transitions and services in a horizontal scroll." },
    tech: ["React", "TypeScript", "Tailwind CSS", "GSAP", "Supabase"],
    img: pataViva,
    nota: { pt: "Na demo, os dados ficam só no teu browser e o painel de administração está aberto em /admin.", en: "In the demo, data stays in your browser only and the admin panel is open at /admin." },
    links: [{ label: { pt: "Ver demo", en: "View demo" }, tipo: "demo", url: "/demos/pata-viva/" }],
  },
  {
    id: "dolce-onda",
    categoria: "web",
    titulo: "Dolce Onda",
    resumo: { pt: "Gelataria italiana à beira-mar, com um gelado em 3D e take-away.", en: "A seaside Italian gelato shop, with a 3D ice cream and take-away." },
    texto:
      { pt: "Site para uma gelataria italiana artesanal. O hero tem um cone de gelado em 3D, as secções animam ao fazer scroll e há tema claro e escuro. No take-away, o cliente monta o gelado no site e o pedido segue para o Uber Eats para pagar.", en: "Website for an artisan Italian gelato shop. The hero has a 3D ice cream cone, sections animate on scroll and there are light and dark themes. For take-away, customers build their ice cream on the site and the order goes to Uber Eats for payment." },
    tech: ["Three.js", "GSAP", "JavaScript", "HTML", "CSS"],
    img: dolceOnda,
    links: [{ label: { pt: "Ver demo", en: "View demo" }, tipo: "demo", url: "/demos/dolce-onda/" }],
  },
  {
    id: "agulha-firme",
    categoria: "web",
    titulo: "Agulha Firme",
    resumo: { pt: "Loja de peluches de crochet feitos à mão, com simulador de personalização.", en: "Shop for handmade crochet plushies, with a customisation simulator." },
    texto:
      { pt: "Site para uma marca de peluches de crochet feitos à mão. Tem uma galeria da coleção e um simulador onde se escolhe o modelo, a cor do fio e as iniciais a bordar, com pré-visualização. O pedido fica pronto a enviar por mensagem no Instagram.", en: "Website for a brand of handmade crochet plushies. It has a gallery of the collection and a simulator to choose the model, yarn colour and embroidered initials, with a live preview. The order is ready to send as an Instagram message." },
    tech: ["JavaScript", "HTML", "CSS"],
    img: agulhaFirme,
    links: [{ label: { pt: "Ver demo", en: "View demo" }, tipo: "demo", url: "/demos/agulha-firme/" }],
  },
  {
    id: "viriatos",
    categoria: "web",
    titulo: "Viriatos Scouting",
    resumo: { pt: "Aplicação web e mobile de scouting para o Académico de Viseu.", en: "Web and mobile scouting app for Académico de Viseu football club." },
    texto:
      { pt: "Plataforma para análise de jogadores, relatórios técnicos e estatísticas avançadas, com dashboards e gestão de utilizadores.", en: "Platform for player analysis, technical reports and advanced statistics, with dashboards and user management." },
    tech: ["React", "Node.js", "PostgreSQL", "JavaScript", "HTML", "CSS"],
    img: academico,
    links: [
      { label: { pt: "Código do frontend", en: "Frontend code" }, tipo: "github", url: "https://github.com/gilgraca/frontendPI4" },
      { label: { pt: "Código do backend", en: "Backend code" }, tipo: "github", url: "https://github.com/gilgraca/backendPI4" },
    ],
  },
  {
    id: "viriatos-site",
    categoria: "web",
    titulo: { pt: "Site promocional Viriatos Scouting", en: "Viriatos Scouting promo site" },
    resumo: { pt: "Landing page responsiva para apresentar a aplicação Viriatos Scouting.", en: "Responsive landing page presenting the Viriatos Scouting app." },
    texto:
      { pt: "Landing page moderna e responsiva que apresenta a aplicação web e mobile Viriatos Scouting a clubes e treinadores.", en: "Modern, responsive landing page that presents the Viriatos Scouting web and mobile app to clubs and coaches." },
    tech: ["HTML", "CSS", "JavaScript"],
    img: academico,
    links: [{ label: { pt: "Ver código", en: "View code" }, tipo: "github", url: "https://github.com/gilgraca/sitepromocional" }],
  },
  {
    id: "pixel-frame",
    categoria: "web",
    titulo: "Pixel & Frame",
    resumo: { pt: "Plataforma de gestão e divulgação de propostas de emprego.", en: "Platform for managing and advertising job offers." },
    texto:
      { pt: "Liga estudantes e ex-estudantes, empresas, gestores de departamento e um administrador para gerir propostas de emprego num só sítio. Inclui autenticação, persistência em base de dados e permissões por perfil.", en: "Brings students and alumni, companies, department managers and an administrator together to manage job offers in one place. Includes authentication, database persistence and role-based permissions." },
    tech: ["React", "Node.js", "PostgreSQL", "Vite", "JavaScript"],
    img: pixelframe,
    nota: { pt: "Na demo, o servidor é simulado no browser: entra com uma das contas de teste (estudante, empresa, gestor ou admin) no ecrã de login.", en: "In the demo, the server runs in your browser: sign in with one of the test accounts (student, company, manager or admin) on the login screen." },
    links: [
      { label: { pt: "Ver demo", en: "View demo" }, tipo: "demo", url: "/demos/pixel-frame/" },
      { label: { pt: "Ver código", en: "View code" }, tipo: "github", url: "https://github.com/lipyc/PI3_2025" },
    ],
  },
  {
    id: "portfolio",
    categoria: "web",
    titulo: "Portfolio",
    resumo: { pt: "Este site: uma folha de contacto com o meu trabalho.", en: "This site: a contact sheet of my work." },
    texto:
      { pt: "Portfolio pessoal em React, com animações em GSAP inspiradas nas folhas de contacto da fotografia analógica.", en: "Personal portfolio in React, with GSAP animations inspired by the contact sheets of film photography." },
    tech: ["React", "Vite", "GSAP"],
    img: portfolio,
    links: [{ label: { pt: "Ver código", en: "View code" }, tipo: "github", url: "https://github.com/lipyc/Portfolio" }],
  },
  {
    id: "peacock",
    categoria: "fotografia",
    titulo: "Peacock",
    resumo: { pt: "Álbum fotográfico de um pavão.", en: "Photo album of a peacock." },
    texto: { pt: "Série de retratos de um pavão, com atenção à textura e à cor da plumagem.", en: "A series of portraits of a peacock, focused on the texture and colour of its plumage." },
    tech: ["Lightroom", "Photoshop"],
    img: pavao,
    links: [{ label: { pt: "Ver no Behance", en: "View on Behance" }, tipo: "behance", url: "https://www.behance.net/gallery/245182109/Peacock" }],
  },
  {
    id: "caramulo",
    categoria: "fotografia",
    titulo: "Caramulo 2k25",
    resumo: { pt: "Reportagem do Caramulo Motorfestival 2025.", en: "Coverage of the 2025 Caramulo Motorfestival." },
    texto: { pt: "Álbum do Caramulo Motorfestival de 2025: carros, pilotos e o ambiente da serra.", en: "Album from the 2025 Caramulo Motorfestival: cars, drivers and the atmosphere of the mountains." },
    tech: ["Lightroom", "Photoshop"],
    img: caramulo,
    links: [{ label: { pt: "Ver no Behance", en: "View on Behance" }, tipo: "behance", url: "https://www.behance.net/gallery/245183035/Caramulo2k25" }],
  },
  {
    id: "blue-orange",
    categoria: "fotografia",
    titulo: "Blue & Orange",
    resumo: { pt: "Fotografia urbana em teal and orange.", en: "Urban photography in teal and orange." },
    texto:
      { pt: "Álbum urbano editado na estética teal and orange, com um contraste cinematográfico entre tons frios e quentes.", en: "An urban album edited in the teal and orange style, with a cinematic contrast between cool and warm tones." },
    tech: ["Lightroom", "Photoshop"],
    img: blueorange,
    links: [{ label: { pt: "Ver no Behance", en: "View on Behance" }, tipo: "behance", url: "https://www.behance.net/gallery/245185921/Blue-Orange" }],
  },
  {
    id: "rs",
    categoria: "design",
    titulo: "RS",
    resumo: { pt: "Logotipo e manual de identidade pessoal.", en: "Personal logo and identity guidelines." },
    texto:
      { pt: "Manual de identidade do meu logotipo pessoal: elementos abstratos num estilo urbano, com uma paleta curta e coerente.", en: "Identity guidelines for my personal logo: abstract elements in an urban style, with a short, consistent palette." },
    tech: ["Illustrator", "Figma"],
    img: rs,
    links: [{ label: { pt: "Ver no Behance", en: "View on Behance" }, tipo: "behance", url: "https://www.behance.net/gallery/245192491/RS-Logo-Design" }],
  },
  {
    id: "malte-verde",
    categoria: "design",
    titulo: "Malte Verde",
    resumo: { pt: "Identidade para uma marca de bebidas artesanais.", en: "Identity for a craft drinks brand." },
    texto: { pt: "Logotipo e manual de identidade para a Malte Verde, marca de bebidas artesanais.", en: "Logo and identity guidelines for Malte Verde, a craft drinks brand." },
    tech: ["Illustrator", "InDesign", "Figma"],
    img: malte,
    links: [
      {
        label: { pt: "Ver no Behance", en: "View on Behance" },
        tipo: "behance",
        url: "https://www.behance.net/gallery/235804835/Manual-de-identidade-Malte-Verde",
      },
    ],
  },
  {
    id: "a-galhofa",
    categoria: "design",
    titulo: "A Galhofa",
    resumo: { pt: "Manual de identidade de marca.", en: "Brand identity guidelines." },
    texto: { pt: "Manual de identidade para a marca A Galhofa: logotipo, cores, tipografia e regras de utilização.", en: "Identity guidelines for the A Galhofa brand: logo, colours, typography and usage rules." },
    tech: ["Illustrator", "Affinity Designer"],
    img: aGalhofa,
    links: [{ label: { pt: "Ver no Behance", en: "View on Behance" }, tipo: "behance", url: "https://www.behance.net/gallery/258577433/A-galhofa" }],
  },
];
