/* =========================================================================
   INICIALIZAÇÃO
   ========================================================================= */
(function () {
  const { $ } = App;
  document.documentElement.classList.toggle("reduced", App.reduced);
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // abertura
  App.firstLoad = (location.hash || "#/") === "#/";
  const intro = $("#intro");
  if (!App.firstLoad || App.reduced) intro.classList.add("gone");
  else setTimeout(() => intro.classList.add("gone"), 1900);

  // menu mobile
  $("#burger").addEventListener("click", () => {
    const o = !$("#nav").classList.contains("open");
    $("#nav").classList.toggle("open", o); $("#burger").setAttribute("aria-expanded", o);
  });

  // chamadas comerciais (delegação)
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cta]"); if (!b) return;
    e.preventDefault();
    App.contact(b.dataset.cta, { dev: b.dataset.dev, plan: b.dataset.plan });
  });
  $("#btnPresent").addEventListener("click", () => App.Present.start(0));

  // topbar: sólida após rolar, recolhe ao descer
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY, tb = $("#topbar");
    tb.classList.toggle("solid", y > 40);
    tb.classList.toggle("hide", y > 500 && y > lastY + 4 && !document.body.dataset.route.startsWith("corretor"));
    if (y < lastY - 4) tb.classList.remove("hide");
    lastY = y;
  }, { passive: true });

  addEventListener("hashchange", App.render);
  App.render();
  setTimeout(() => (App.firstLoad = false), 3000);

  // erros: nunca quebrar a demonstração silenciosamente
  addEventListener("error", (e) => console.warn("[MRE]", e.message));
})();
