/* =========================================================
   Take-away: montar o gelado e passar o pedido ao Uber Eats
   ========================================================= */
(function () {
  const D = window.DOLCE;
  const $ = (s) => document.querySelector(s);
  const SVGNS = "http://www.w3.org/2000/svg";

  const state = {
    format: D.formats[0],
    flavours: [],      // ids, por ordem de escolha
    extras: new Set(),
    qty: 1,
    order: [],
  };

  /* ---------- Construir os chips ---------- */
  function chip(label, { pressed = false, role = "button", dot } = {}) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    if (role === "radio") { b.setAttribute("role", "radio"); b.setAttribute("aria-checked", pressed); }
    else b.setAttribute("aria-pressed", pressed);
    if (dot) {
      const d = document.createElement("span");
      d.className = "chip__dot";
      d.style.background = dot;
      b.appendChild(d);
    }
    b.appendChild(document.createTextNode(label));
    return b;
  }

  function renderFormats() {
    const box = $("#formatChips");
    box.innerHTML = "";
    D.formats.forEach((f) => {
      const b = chip(`${f.label} · até ${f.scoops}`, { pressed: f.id === state.format.id, role: "radio" });
      b.addEventListener("click", () => {
        state.format = f;
        state.flavours = state.flavours.slice(0, f.scoops);
        renderFormats(); renderFlavours(); drawPreview(true);
      });
      box.appendChild(b);
    });
  }

  function renderFlavours() {
    const box = $("#flavourChips");
    box.innerHTML = "";
    const full = state.flavours.length >= state.format.scoops;
    D.flavours.forEach((f) => {
      const on = state.flavours.includes(f.id);
      const b = chip(f.pt, { pressed: on, dot: f.color });
      b.disabled = !on && full;
      b.addEventListener("click", () => {
        if (on) state.flavours = state.flavours.filter((id) => id !== f.id);
        else if (!full) state.flavours.push(f.id);
        renderFlavours(); drawPreview(!on);
      });
      box.appendChild(b);
    });
    $("#flavourCount").textContent = `${state.flavours.length}/${state.format.scoops}`;
  }

  function renderExtras() {
    const box = $("#extraChips");
    box.innerHTML = "";
    D.extras.forEach((e) => {
      const on = state.extras.has(e.id);
      const b = chip(e.label, { pressed: on });
      b.addEventListener("click", () => {
        on ? state.extras.delete(e.id) : state.extras.add(e.id);
        renderExtras(); drawPreview(false);
      });
      box.appendChild(b);
    });
  }

  /* ---------- Pré-visualização 2D (SVG) ---------- */
  function el(tag, attrs, parent) {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function drawPreview(animateLast) {
    const svg = $("#previewSvg");
    svg.innerHTML = "";
    const type = state.format.type;
    const flavours = state.flavours.map((id) => D.flavours.find((f) => f.id === id));

    // Posições das bolas consoante o recipiente
    const base = type === "cone" ? { y: 150, r: 48 } : type === "box" ? { y: 168, r: 40 } : { y: 160, r: 44 };
    const scoopsG = el("g", {}, null);

    flavours.forEach((f, i) => {
      let cx = 110, cy = base.y - i * 46, r = base.r - i * 4;
      if (type === "box") { cx = 60 + i * 50; cy = base.y; r = 34; }
      const g = el("g", { class: "pv-scoop" }, scoopsG);
      el("circle", { cx, cy, r, fill: f.color, stroke: "rgba(0,0,0,.08)", "stroke-width": 2 }, g);
      el("circle", { cx: cx - r * .35, cy: cy - r * .35, r: r * .22, fill: "#fff", opacity: .35 }, g);
      if (f.id === "stracciatella" || f.id === "cheesecake") {
        for (let k = 0; k < 5; k++) el("circle", { cx: cx - r * .5 + k * r * .25, cy: cy + (k % 2 ? 6 : -4), r: 3, fill: f.accent }, g);
      }
      if (animateLast && i === flavours.length - 1 && window.gsap) {
        gsap.from(g, { y: -160, duration: .7, ease: "bounce.out" });
      }
    });

    // Recipiente
    if (type === "cone") {
      svg.appendChild(scoopsG);
      el("path", { d: "M62 160 L110 292 L158 160 Z", fill: "#E2AE68" }, svg);
      el("path", { d: "M72 180 L148 180 M80 204 L140 204 M88 228 L132 228 M96 252 L124 252", stroke: "#B9813F", "stroke-width": 4 }, svg);
      el("path", { d: "M58 156 Q110 176 162 156 L158 168 Q110 186 62 168 Z", fill: "#C98D45" }, svg);
    } else if (type === "cup") {
      svg.appendChild(scoopsG);
      el("path", { d: "M52 168 L72 290 L148 290 L168 168 Z", fill: "#FFFFFF", stroke: "#3B2418", "stroke-width": 3 }, svg);
      el("path", { d: "M58 205 L162 205", stroke: "#F7A8B8", "stroke-width": 10 }, svg);
      el("text", { x: 110, y: 255, "text-anchor": "middle", "font-family": "Fraunces, serif", "font-weight": 800, "font-size": 22, fill: "#3B2418" }, svg).textContent = "Dolce Onda";
    } else {
      el("rect", { x: 22, y: 140, width: 176, height: 140, rx: 16, fill: "#FFFFFF", stroke: "#3B2418", "stroke-width": 3 }, svg);
      svg.appendChild(scoopsG);
      el("rect", { x: 22, y: 196, width: 176, height: 84, rx: 0, fill: "#FFFFFF" }, svg);
      el("rect", { x: 22, y: 196, width: 176, height: 84, fill: "none", stroke: "#3B2418", "stroke-width": 3 }, svg);
      el("text", { x: 110, y: 248, "text-anchor": "middle", "font-family": "Fraunces, serif", "font-weight": 800, "font-size": 24, fill: "#3B2418" }, svg).textContent = "Dolce Onda";
    }

    // Extras
    if (flavours.length) {
      const top = type === "box" ? { x: 110, y: 130 } : { x: 110, y: base.y - (flavours.length - 1) * 46 - base.r + (flavours.length - 1) * 4 };
      if (state.extras.has("chantilly")) {
        el("path", { d: `M${top.x - 26} ${top.y + 10} q8 -28 26 -36 q18 8 26 36 z`, fill: "#FFFDF8", stroke: "#EADBC4", "stroke-width": 2 }, svg);
      }
      if (state.extras.has("calda")) {
        el("path", { d: `M${top.x - 34} ${top.y + 18} q10 16 18 0 q10 22 20 0 q10 14 18 0 q8 18 16 0`, stroke: "#5A3220", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, svg);
      }
      if (state.extras.has("granulado")) {
        const cols = ["#F7A8B8", "#7FC8D6", "#FFC56B", "#A8D5A2", "#fff"];
        for (let k = 0; k < 14; k++) {
          const a = (k / 14) * Math.PI - Math.PI;
          el("rect", { x: top.x + Math.cos(a) * 30 - 4, y: top.y + 22 + Math.sin(a) * 14, width: 9, height: 3, rx: 1.5, fill: cols[k % 5], transform: `rotate(${k * 37} ${top.x + Math.cos(a) * 30} ${top.y + 22 + Math.sin(a) * 14})` }, svg);
        }
      }
      if (state.extras.has("bolacha")) {
        el("rect", { x: top.x + 14, y: top.y - 30, width: 14, height: 54, rx: 4, fill: "#D9A15B", transform: `rotate(18 ${top.x + 21} ${top.y})` }, svg);
      }
    }
  }

  /* ---------- Pedido ---------- */
  function describe(item) {
    const fl = item.flavours.map((id) => D.flavours.find((f) => f.id === id).pt).join(", ");
    const ex = item.extras.map((id) => D.extras.find((e) => e.id === id).label).join(", ");
    return { title: `${item.qty}× ${item.format.label}`, detail: fl + (ex ? ` · ${ex}` : "") };
  }

  function renderOrder() {
    const list = $("#orderList");
    list.innerHTML = "";
    if (!state.order.length) {
      list.innerHTML = '<li class="order__empty">Ainda vazio. Monte um gelado ao lado. 🍦</li>';
      return;
    }
    state.order.forEach((item, idx) => {
      const { title, detail } = describe(item);
      const li = document.createElement("li");
      li.innerHTML = `<div><b>${title}</b><span>${detail}</span></div>`;
      const rm = document.createElement("button");
      rm.className = "order__remove"; rm.type = "button"; rm.setAttribute("aria-label", "Remover"); rm.textContent = "×";
      rm.addEventListener("click", () => { state.order.splice(idx, 1); renderOrder(); });
      li.appendChild(rm);
      list.appendChild(li);
      if (idx === state.order.length - 1 && window.gsap) gsap.from(li, { x: 40, opacity: 0, duration: .5, ease: "back.out(2)" });
    });
  }

  function orderText() {
    const lines = state.order.map((it) => { const d = describe(it); return `• ${d.title}: ${d.detail}`; });
    return `Pedido Dolce Onda\n${lines.join("\n")}`;
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-visible"), 2600);
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
      ta.remove(); return ok;
    }
  }

  function init() {
    if (!$("#formatChips")) return;
    renderFormats(); renderFlavours(); renderExtras(); drawPreview(false); renderOrder();

    $("#qtyMinus").addEventListener("click", () => { state.qty = Math.max(1, state.qty - 1); $("#qtyValue").textContent = state.qty; });
    $("#qtyPlus").addEventListener("click", () => { state.qty = Math.min(20, state.qty + 1); $("#qtyValue").textContent = state.qty; });

    $("#addToOrder").addEventListener("click", () => {
      if (!state.flavours.length) { toast("Escolha pelo menos um sabor 🍨"); return; }
      state.order.push({ format: state.format, flavours: [...state.flavours], extras: [...state.extras], qty: state.qty });
      state.flavours = []; state.extras.clear(); state.qty = 1;
      $("#qtyValue").textContent = 1;
      renderFlavours(); renderExtras(); drawPreview(false); renderOrder();
      toast("Adicionado ao pedido!");
    });

    $("#copyOrder").addEventListener("click", async () => {
      if (!state.order.length) { toast("O pedido está vazio"); return; }
      toast((await copy(orderText())) ? "Pedido copiado 📋" : "Não foi possível copiar");
    });

    // Ao abrir o Uber Eats, copiamos o pedido para colar nas notas
    $("#uberBtn").addEventListener("click", async () => {
      if (state.order.length && (await copy(orderText()))) {
        toast("Pedido copiado: cole-o nas notas do Uber Eats");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
