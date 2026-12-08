/* =========================================================================
   MODO APRESENTAÇÃO PRESENCIAL
   Tela cheia, sem elementos administrativos, capítulos navegáveis pelo
   teclado (← →), barra discreta. Esc sai. H oculta a barra.
   ========================================================================= */
(function () {
  const { $, $$, esc } = App;
  const id = "castanheira-333";
  const CH = [
    ["Abertura", "#/"], ["Portfólio", "#/empreendimentos"], ["Castanheira 333", `#/e/${id}`],
    ["Maquete 3D", `#/e/${id}/maquete`], ["Evolução da obra", `#/e/${id}/maquete?evolucao=1`], ["Lazer", `#/e/${id}/lazer`],
    ["Plantas", `#/e/${id}/plantas`], ["Apartamento 3D", `#/e/${id}/apartamento-3d`], ["Vídeo", `#/e/${id}/video`], ["Atendimento", "#/fim"]
  ];
  let on = false, idle;
  const bar = () => $("#presentBar");
  const P = (App.Present = {
    start(i = 0) {
      on = true; document.body.classList.add("presenting"); bar().hidden = false;
      App.fullscreen(document.documentElement, true);
      $("#pbChapters").innerHTML = CH.map((c, k) => `<button data-k="${k}">${esc(c[0])}</button>`).join("");
      $$("#pbChapters button").forEach((b) => (b.onclick = () => P.go(+b.dataset.k)));
      P.go(i); wake();
    },
    stop() { on = false; document.body.classList.remove("presenting"); bar().hidden = true; App.fullscreen(null, false); },
    go(k) { k = Math.max(0, Math.min(CH.length - 1, k)); P.cur = k; if ((location.hash || "#/") === CH[k][1]) App.render(); else location.hash = CH[k][1]; P.sync(); },
    sync() {
      if (!on) return;
      const h = location.hash || "#/";
      let k = CH.findIndex((c) => c[1] === h); if (k < 0 && (CH[P.cur] || [])[1] && CH[P.cur][1].split("?")[0] === h.split("?")[0]) k = P.cur; if (k < 0) k = CH.findIndex((c) => c[1].split("?")[0] === h.split("?")[0]); if (k >= 0) P.cur = k;
      $$("#pbChapters button").forEach((b, i) => b.classList.toggle("on", i === P.cur));
      const a = $(`#pbChapters button[data-k="${P.cur}"]`); a && a.scrollIntoView({ inline: "center", block: "nearest" });
    },
    isOn: () => on, cur: 0
  });
  function wake() { bar().classList.remove("dim"); clearTimeout(idle); idle = setTimeout(() => on && bar().classList.add("dim"), 3500); }
  document.addEventListener("pointermove", () => on && wake(), { passive: true });
  document.addEventListener("keydown", (e) => {
    if (/input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return;
    if (e.key === "p" || e.key === "P") { on ? P.stop() : P.start(0); return; }
    if (!on) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); P.go(P.cur + 1); wake(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); P.go(P.cur - 1); wake(); }
    if (e.key === "h" || e.key === "H") bar().hidden = !bar().hidden;
    if (e.key === "Escape" && !$(".modal")) P.stop();
  });
  document.addEventListener("fullscreenchange", () => { if (on && !document.fullscreenElement && !App._fsGrace) { /* mantém modo, apenas saiu da tela cheia */ } });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("#presentBar [data-p]"); if (!b) return;
    if (b.dataset.p === "prev") P.go(P.cur - 1); else if (b.dataset.p === "next") P.go(P.cur + 1); else P.stop();
  });

  // rota: vídeo em destaque
  App.route(/^\/e\/([\w-]+)\/video$/, (view, m) => {
    const d = App.dev(m[1]);
    view.innerHTML = `<section class="c333 c-wine-d" style="min-height:100svh;padding:calc(var(--topbar) + 30px) var(--pad) 90px"><div class="wrap" style="padding:0">
      <div class="eyebrow">Vídeo · 15 segundos</div><h1 class="h2" style="margin:12px 0 24px">Uma nova perspectiva de morar.</h1>${App.videoHTML(d)}</div></section>`;
    const v = $("video", view); if (v && P.isOn()) { v.muted = true; v.play().catch(() => {}); }
  });
  // rota: encerramento
  App.route(/^\/fim$/, (view) => {
    view.innerHTML = `<section class="gate"><div class="gate-box">
      <img src="${RE.broker.photos.hero}" alt="" style="width:180px;height:180px;object-fit:cover;object-position:50% 15%;border-radius:50%;margin:0 auto 24px;border:1px solid var(--gold);background:var(--petrol-2)">
      <div class="eyebrow">Seu próximo imóvel começa com a escolha certa.</div>
      <h1 class="h1" style="margin:16px 0 8px;font-size:clamp(40px,6vw,76px)">Milton Oliveira Júnior</h1>
      <p class="eyebrow" style="color:rgba(245,241,233,.6)">Consultoria Imobiliária · CRECI 6627</p>
      <div class="row" style="justify-content:center;margin-top:34px"><button class="btn-gold" data-cta="agendar">Agendar atendimento</button><button class="btn-ghost" data-cta="apresentacao" data-dev="castanheira-333">Receber apresentação</button><a class="btn-ghost" href="#/encontrar">Encontrar meu imóvel</a></div>
    </div></section>`;
  });
})();
