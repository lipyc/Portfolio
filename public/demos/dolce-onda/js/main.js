/* =========================================================
   Animações 2D e de scroll (GSAP + ScrollTrigger + SplitText)
   ========================================================= */
(function () {
  const D = window.DOLCE;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";

  document.body.classList.add("is-loading");
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Cartões de sabor ---------- */
  function scoopSvg(f) {
    return `<svg viewBox="0 0 160 160" aria-hidden="true">
      <ellipse cx="80" cy="140" rx="50" ry="8" fill="rgba(59,36,24,.12)"/>
      <path d="M30 100 Q30 40 80 36 Q130 40 130 100 Q118 92 108 104 Q96 116 84 104 Q72 94 60 106 Q46 116 30 100Z" fill="${f.color}"/>
      <circle cx="60" cy="62" r="10" fill="#fff" opacity=".35"/>
      <path d="M44 104 q6 26 12 0" stroke="${f.color}" stroke-width="10" stroke-linecap="round" fill="none" class="drip"/>
      <circle cx="98" cy="70" r="5" fill="${f.accent}"/><circle cx="76" cy="84" r="4" fill="${f.accent}" opacity=".7"/>
      <path d="M40 104 L120 104 L108 132 L52 132 Z" fill="#fff" stroke="#3B2418" stroke-width="3"/>
    </svg>`;
  }
  const track = $("#flavourTrack");
  D.flavours.forEach((f) => {
    const card = document.createElement("article");
    card.className = "flavour-card";
    card.innerHTML = `<div class="flavour-card__bg" style="background:${f.color}"></div>${scoopSvg(f)}<h3>${f.name}</h3><p>${f.pt}</p>`;
    track.appendChild(card);
  });

  /* ---------- Horário e estado "aberto agora" ---------- */
  const dayNames = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const order = [1, 2, 3, 4, 5, 6, 0];
  const now = new Date();
  const today = now.getDay();
  const hoursList = $("#hoursList");
  order.forEach((d) => {
    const li = document.createElement("li");
    const h = D.hours[d];
    li.innerHTML = `<span>${dayNames[d]}</span><span>${h ? `${h[0]} – ${h[1]}` : "Fechado"}</span>`;
    if (d === today) li.classList.add("is-today");
    hoursList.appendChild(li);
  });
  (function status() {
    const el = $("#openStatus");
    const h = D.hours[today];
    const toMin = (t) => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
    const mins = now.getHours() * 60 + now.getMinutes();
    const open = h && mins >= toMin(h[0]) && mins < toMin(h[1]);
    el.classList.add(open ? "is-open" : "is-closed");
    $(".status__text", el).textContent = open ? `Aberto agora · até às ${h[1] === "24:00" ? "00:00" : h[1]}` : "Fechado agora";
  })();

  /* ---------- Sem GSAP ou movimento reduzido: mostrar tudo ---------- */
  const loader = $("#loader");
  if (!hasGsap || reduced) {
    loader.remove();
    document.body.classList.remove("is-loading");
    $$(".story__step").forEach((s) => (s.style.position = "relative", s.style.opacity = 1));
    $(".reviews__big").textContent = "4,8";
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  /* ---------- Loader ---------- */
  const tlLoad = gsap.timeline({ onComplete: intro });
  tlLoad
    .from(".loader__scoop", { y: -120, opacity: 0, stagger: { each: .18, from: "start" }, duration: .6, ease: "bounce.out" })
    .from(".loader__text", { y: 20, opacity: 0, duration: .4 }, "-=.2")
    .to(loader, { yPercent: -100, duration: .8, ease: "power4.inOut", delay: .25 });

  /* ---------- Entrada do hero ---------- */
  function intro() {
    loader.remove();
    document.body.classList.remove("is-loading");
    const title = $("#heroTitle");
    let chars = title;
    if (window.SplitText) chars = new SplitText(title, { type: "chars,words" }).chars;
    gsap.timeline()
      .from(chars, { yPercent: 120, rotate: 12, opacity: 0, stagger: .035, duration: .9, ease: "back.out(1.8)" })
      .from([".hero__eyebrow", ".hero__lead", ".hero__ctas", ".hero__badge"], { y: 30, opacity: 0, stagger: .1, duration: .7, ease: "power3.out" }, "-=.6")
      .from(".nav", { y: -80, duration: .7, ease: "power3.out" }, "<");
    window.dispatchEvent(new Event("dolce:intro"));
  }

  /* ---------- Nav ---------- */
  ScrollTrigger.create({
    start: 60,
    onToggle: (self) => $("#nav").classList.toggle("is-scrolled", self.isActive),
  });

  /* ---------- Granulado 2D a flutuar no hero ---------- */
  const sprinkleBox = $("#sprinkles");
  const cols = ["#F7A8B8", "#A8D5A2", "#FFC56B", "#7FC8D6", "#7B4A32", "#D9536B"];
  for (let i = 0; i < 34; i++) {
    const s = document.createElement("span");
    s.className = "sprinkle";
    s.style.background = cols[i % cols.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    sprinkleBox.appendChild(s);
    gsap.set(s, { rotate: Math.random() * 360, scale: .6 + Math.random() * .8 });
    gsap.to(s, { y: "+=" + (20 + Math.random() * 40), rotate: "+=" + (Math.random() * 120 - 60), duration: 2 + Math.random() * 3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: Math.random() * 2 });
  }
  // Paralaxe do granulado com o rato
  const qx = gsap.quickTo(sprinkleBox, "x", { duration: .8, ease: "power3" });
  const qy = gsap.quickTo(sprinkleBox, "y", { duration: .8, ease: "power3" });
  window.addEventListener("pointermove", (e) => {
    qx((e.clientX / innerWidth - .5) * -30);
    qy((e.clientY / innerHeight - .5) * -30);
  });
  // Hero sai suavemente ao fazer scroll
  gsap.to(".hero__content", { yPercent: -25, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* ---------- Marquee que reage à velocidade do scroll ---------- */
  const mq = gsap.to(".marquee__track", { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
  ScrollTrigger.create({
    trigger: ".marquee", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
      gsap.to(mq, { timeScale: 1 + Math.abs(v), duration: .2, overwrite: true });
      gsap.to(mq, { timeScale: 1, duration: 1.2, delay: .2 });
    },
  });

  /* ---------- História: o cone enche-se com o scroll ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 0px)", () => {
    const scoops = $$(".story__scoop");
    const steps = $$(".story__step");
    gsap.set(scoops, { y: -500, opacity: 0 });
    gsap.set(steps.slice(1), { opacity: 0, y: 40 });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: ".story", start: "top top", end: "+=2400", scrub: 1, pin: ".story__pin", anticipatePin: 1 },
    });
    // ordem de baixo para cima: data-step 1, 2, 3
    [1, 2, 3].forEach((n, i) => {
      const sc = $(`.story__scoop[data-step="${n}"]`);
      const st = $(`.story__step[data-step="${n}"]`);
      if (i > 0) {
        const prev = $(`.story__step[data-step="${n - 1}"]`);
        tl.to(prev, { opacity: 0, y: -40, duration: .4 });
        tl.to(st, { opacity: 1, y: 0, duration: .4 }, "<.2");
      }
      tl.to(sc, { y: 0, opacity: 1, duration: 1, ease: "bounce.out" }, i > 0 ? "<" : 0);
      tl.to({}, { duration: .5 });
    });
    tl.fromTo(".story__drip", { strokeDasharray: 80, strokeDashoffset: 80 }, { strokeDashoffset: 0, duration: .6 }, "-=.6");
    tl.to(".story__cone", { rotate: -6, scale: 1.05, duration: .5, ease: "sine.inOut" });
  });

  /* ---------- Sabores: scroll horizontal (desktop) ---------- */
  mm.add("(min-width: 821px)", () => {
    const tr = $("#flavourTrack");
    const dist = () => tr.scrollWidth - innerWidth;
    const tween = gsap.to(tr, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: ".flavours", start: "top top", end: () => "+=" + dist(), scrub: 1, pin: true, invalidateOnRefresh: true },
    });
    $$(".flavour-card").forEach((c, i) => {
      gsap.from(c, { y: 80, rotate: i % 2 ? 6 : -6, opacity: 0, ease: "power2.out",
        scrollTrigger: { trigger: c, containerAnimation: tween, start: "left 95%", end: "left 60%", scrub: true } });
      gsap.to($(".drip", c), { attr: { d: "M44 104 q6 40 12 0" }, repeat: -1, yoyo: true, duration: 1.4 + i * .1, ease: "sine.inOut" });
    });
  });

  /* ---------- Títulos: revelar ao entrar ---------- */
  $$(".section-title").forEach((t) => {
    let target = t;
    if (window.SplitText) target = new SplitText(t, { type: "lines,words", linesClass: "split-line" }).words;
    gsap.from(target, { yPercent: 100, opacity: 0, stagger: .05, duration: .8, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 85%" } });
  });
  $$(".eyebrow, .muted").forEach((e) => gsap.from(e, { y: 20, opacity: 0, duration: .6, scrollTrigger: { trigger: e, start: "top 90%" } }));

  /* ---------- Crepes & waffles ---------- */
  gsap.from(".sweets__list li", { x: -60, opacity: 0, stagger: .12, duration: .7, ease: "back.out(1.6)", scrollTrigger: { trigger: ".sweets__list", start: "top 80%" } });
  gsap.from(".sweets__waffle", { rotate: -25, scale: .6, opacity: 0, duration: 1.2, ease: "elastic.out(1, .6)", scrollTrigger: { trigger: ".sweets__art", start: "top 75%" } });
  gsap.fromTo(".sweets__choc", { strokeDasharray: 320, strokeDashoffset: 320 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".sweets__art", start: "top 70%", end: "center center", scrub: true } });
  $$(".fruit").forEach((f, i) => {
    gsap.to(f, { yPercent: (i % 2 ? -1 : 1) * 120, rotate: (i % 2 ? 1 : -1) * 90, ease: "none", scrollTrigger: { trigger: ".sweets", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(f, { y: "+=12", duration: 1.6 + i * .3, yoyo: true, repeat: -1, ease: "sine.inOut" });
  });

  /* ---------- Take-away ---------- */
  gsap.from(".builder__group, .builder__qty", { y: 60, opacity: 0, stagger: .12, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".builder", start: "top 80%" } });
  gsap.from(".builder__preview", { y: 80, rotate: 3, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".builder", start: "top 80%" } });

  /* ---------- Opiniões: contador ---------- */
  const big = $(".reviews__big");
  const obj = { v: 0 };
  gsap.to(obj, {
    v: 4.8, duration: 1.6, ease: "power2.out",
    onUpdate: () => (big.textContent = obj.v.toFixed(1).replace(".", ",")),
    scrollTrigger: { trigger: ".reviews", start: "top 75%" },
  });
  gsap.from(".theme", { y: 60, opacity: 0, stagger: .15, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".reviews__themes", start: "top 80%" } });

  /* ---------- Visitar ---------- */
  gsap.from(".visit__map", { clipPath: "inset(0 0 100% 0 round 28px)", duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".visit", start: "top 70%" } });
  gsap.from(".hours li", { x: -30, opacity: 0, stagger: .06, duration: .5, scrollTrigger: { trigger: ".hours", start: "top 85%" } });

  /* ---------- Links internos com scroll suave ---------- */
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id.length > 1 && $(id);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 70, behavior: "smooth" });
  }));

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
