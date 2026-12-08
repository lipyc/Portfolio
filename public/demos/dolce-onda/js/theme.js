/* =========================================================
   Tema claro / escuro
   ========================================================= */
(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const meta = document.getElementById("themeColor");

  function apply(theme, save) {
    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", theme === "dark" ? "#1C130F" : "#FFF4E6");
    if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro");
    if (save) { try { localStorage.setItem("dolce-onda-theme", theme); } catch (e) {} }
    window.dispatchEvent(new CustomEvent("dolce:theme", { detail: theme }));
  }

  apply(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  if (btn) btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next, true);
    if (window.gsap) gsap.fromTo(btn, { scale: 0.8, rotate: -20 }, { scale: 1, rotate: 0, duration: 0.6, ease: "elastic.out(1, .5)" });
  });

  // Segue o sistema enquanto o utilizador não escolher manualmente
  const mq = matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("dolce-onda-theme"); } catch (_) {}
    if (!saved) apply(e.matches ? "dark" : "light", false);
  });
})();
