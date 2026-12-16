// Textos fixos do site, em português e em inglês.
// Os textos dos projetos estão em projetos.js, junto de cada projeto.
export const TEXTOS = {
  pt: {
    meta: {
      titulo: "Rodrigo Simões — Web, design e fotografia",
      descricao: "Rodrigo Simões — desenvolvimento web, design gráfico e fotografia. Viseu, Portugal.",
    },
    saltar: "Saltar para o conteúdo",
    cabecalho: {
      inicio: "Rodrigo Simões, voltar ao início",
      menu: "Menu",
      fechar: "Fechar",
      navegacao: "Principal",
      links: { sobre: "Sobre", competencias: "Competências", projetos: "Projetos", contactos: "Contactos" },
      idioma: "Switch to English",
      idiomaCurto: "EN",
      idiomaLang: "en",
      temaEscuro: "Ativar modo escuro",
      temaClaro: "Ativar modo claro",
    },
    inicio: {
      intro:
        "Desenvolvo aplicações web, desenho identidades visuais e fotografo pessoas, carros e cidades. Formado em Tecnologias e Design de Multimédia, em Viseu.",
      fotoAlt: "Retrato de Rodrigo Simões de óculos escuros",
      redes: "Redes",
    },
    sobre: {
      titulo: "Sobre mim",
      fotoAlt: "Rodrigo sentado numa rocha com um vale verde e amarelo atrás",
      abertura:
        "Tenho 26 anos, sou de Viseu e licenciei-me em Tecnologias e Design de Multimédia no Instituto Politécnico de Viseu.",
      paragrafos: [
        "Comecei como fotógrafo freelancer, em casamentos e ensaios. Foi aí que aprendi a olhar para os detalhes, a enquadrar e a perceber o que um cliente quer antes de o dizer. Hoje levo esse olhar para o design e para o código.",
        "Gosto de trabalhar em equipas multidisciplinares e de entregar soluções funcionais, escaláveis e bem estruturadas.",
      ],
      interesses:
        "Fora do ecrã: fotografia, design, música, viagens e cultura, e qualquer tecnologia nova que valha a pena experimentar.",
    },
    competencias: {
      titulo: "Competências",
      areas: {
        frontend: "Frontend",
        backend: "Backend",
        mobile: "Mobile",
        dados: "Base de dados",
        design: "Design",
        fotografia: "Fotografia",
      },
    },
    projetos: {
      titulo: "Projetos",
      filtrar: "Filtrar projetos",
      escolher: "Escolher projeto",
      ver: "Ver projeto",
      fechar: "Fechar",
      imagem: (titulo) => `Imagem do projeto ${titulo}`,
      feitoCom: (lista) => `Feito com ${lista}.`,
      locale: "pt-PT",
    },
    contactos: {
      titulo: "Vamos falar",
      nota: "Tem um projeto, uma vaga ou uma sessão fotográfica em mente? Escreva-me diretamente ou use o formulário.",
      copiar: "Copiar email",
      copiado: "Email copiado",
      copiadoLeitor: "Email copiado para a área de transferência",
      nome: "Nome",
      email: "Email",
      assunto: "Assunto",
      mensagem: "Mensagem",
      enviar: "Enviar mensagem",
      aEnviar: "A enviar…",
      enviado: "Mensagem enviada. Respondo em breve.",
      erro: "Não foi possível enviar a mensagem. Tente de novo ou escreva para o email ao lado.",
    },
    galeria: {
      ver: "Ver galeria",
      fechar: "Fechar",
      voltar: "Voltar aos projetos",
      total: (n) => `${n} fotografias`,
      alt: (titulo, n) => `${titulo}, fotografia ${n}`,
    },
    rodape: { voltar: "Voltar ao início" },
  },

  en: {
    meta: {
      titulo: "Rodrigo Simões — Web, design and photography",
      descricao: "Rodrigo Simões — web development, graphic design and photography. Viseu, Portugal.",
    },
    saltar: "Skip to content",
    cabecalho: {
      inicio: "Rodrigo Simões, back to top",
      menu: "Menu",
      fechar: "Close",
      navegacao: "Main",
      links: { sobre: "About", competencias: "Skills", projetos: "Projects", contactos: "Contact" },
      idioma: "Mudar para português",
      idiomaCurto: "PT",
      idiomaLang: "pt-PT",
      temaEscuro: "Switch to dark mode",
      temaClaro: "Switch to light mode",
    },
    inicio: {
      intro:
        "I build web applications, design visual identities and photograph people, cars and cities. Graduated in Multimedia Technology and Design, in Viseu.",
      fotoAlt: "Portrait of Rodrigo Simões wearing sunglasses",
      redes: "Social links",
    },
    sobre: {
      titulo: "About me",
      fotoAlt: "Rodrigo sitting on a rock with a green and yellow valley behind him",
      abertura:
        "I'm 26, I'm from Viseu, and I graduated in Multimedia Technology and Design from the Polytechnic Institute of Viseu.",
      paragrafos: [
        "I started out as a freelance photographer, shooting weddings and portrait sessions. That's where I learned to look at the details, to frame a shot and to understand what a client wants before they say it. Today I bring that eye to design and code.",
        "I like working in multidisciplinary teams and delivering solutions that are functional, scalable and well structured.",
      ],
      interesses:
        "Away from the screen: photography, design, music, travel and culture, and any new technology worth trying.",
    },
    competencias: {
      titulo: "Skills",
      areas: {
        frontend: "Frontend",
        backend: "Backend",
        mobile: "Mobile",
        dados: "Databases",
        design: "Design",
        fotografia: "Photography",
      },
    },
    projetos: {
      titulo: "Projects",
      filtrar: "Filter projects",
      escolher: "Choose a project",
      ver: "View project",
      fechar: "Close",
      imagem: (titulo) => `Image of the ${titulo} project`,
      feitoCom: (lista) => `Made with ${lista}.`,
      locale: "en-GB",
    },
    contactos: {
      titulo: "Let's talk",
      nota: "Have a project, a job opening or a photo shoot in mind? Write to me directly or use the form.",
      copiar: "Copy email",
      copiado: "Email copied",
      copiadoLeitor: "Email copied to the clipboard",
      nome: "Name",
      email: "Email",
      assunto: "Subject",
      mensagem: "Message",
      enviar: "Send message",
      aEnviar: "Sending…",
      enviado: "Message sent. I'll get back to you soon.",
      erro: "The message couldn't be sent. Try again, or write to the email address shown here.",
    },
    galeria: {
      ver: "View gallery",
      fechar: "Close",
      voltar: "Back to projects",
      total: (n) => `${n} photos`,
      alt: (titulo, n) => `${titulo}, photo ${n}`,
    },
    rodape: { voltar: "Back to top" },
  },
};
