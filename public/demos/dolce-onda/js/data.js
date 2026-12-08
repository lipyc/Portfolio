/* =========================================================
   Dados do site — edite aqui sabores, formatos e horário.
   ========================================================= */
window.DOLCE = {
  uberEatsUrl:
    "https://www.ubereats.com/pt",
  phone: "+351210000000",

  // Sabores (cor = cor da bola na ilustração)
  flavours: [
    { id: "pistacchio",    name: "Pistacchio",    pt: "Pistácio",          color: "#A8D5A2", accent: "#6E9E5F" },
    { id: "cioccolato",    name: "Cioccolato",    pt: "Chocolate",         color: "#7B4A32", accent: "#4E2B1C" },
    { id: "caffe",         name: "Caffè",         pt: "Café",              color: "#B48A68", accent: "#7D5A3E" },
    { id: "cheesecake",    name: "Cheesecake",    pt: "Cheesecake",        color: "#F6E2B3", accent: "#C8504F" },
    { id: "fragola",       name: "Fragola",       pt: "Morango",           color: "#F7A8B8", accent: "#D9536B" },
    { id: "limone",        name: "Limone",        pt: "Limão",             color: "#FFF1A6", accent: "#E8C93A" },
    { id: "stracciatella", name: "Stracciatella", pt: "Nata com chocolate", color: "#FBF6EC", accent: "#3B2418" },
    { id: "nocciola",      name: "Nocciola",      pt: "Avelã",             color: "#D2A679", accent: "#94673E" },
    { id: "mango",         name: "Mango",         pt: "Manga",             color: "#FFC56B", accent: "#F08C2E" },
    { id: "frutti",        name: "Frutti di bosco", pt: "Frutos vermelhos", color: "#B9578A", accent: "#7A2F59" },
  ],

  // Formatos do take-away (scoops = número máximo de sabores)
  formats: [
    { id: "copo-p",  label: "Copo pequeno", scoops: 2, type: "cup" },
    { id: "copo-m",  label: "Copo médio",   scoops: 3, type: "cup" },
    { id: "cone",    label: "Cone",          scoops: 2, type: "cone" },
    { id: "caixa",   label: "Caixa 500 ml",  scoops: 3, type: "box" },
  ],

  extras: [
    { id: "chantilly", label: "Chantilly" },
    { id: "calda",     label: "Calda de chocolate" },
    { id: "granulado", label: "Granulado" },
    { id: "bolacha",   label: "Bolacha" },
  ],

  // Horário (0 = domingo … 6 = sábado). null = fechado.
  hours: {
    0: ["10:00", "24:00"],
    1: null,
    2: null,
    3: null,
    4: ["12:00", "24:00"],
    5: ["12:00", "24:00"],
    6: ["12:00", "24:00"],
  },
};
