/* =========================================================================
   CORE — utilidades, armazenamento local, roteador, modais, contato
   ========================================================================= */
(function () {
  const App = (window.App = {});
  App.reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  App.isMobile = () => window.innerWidth <= 900;
  App.cleanups = [];

  /* ---------- armazenamento (localStorage com proteção) ---------- */
  const mem = {};
  App.store = {
    get(k, d) {
      try { const v = localStorage.getItem("mre:" + k); return v == null ? (k in mem ? mem[k] : d) : JSON.parse(v); }
      catch (e) { return k in mem ? mem[k] : d; }
    },
    set(k, v) { mem[k] = v; try { localStorage.setItem("mre:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- DOM ---------- */
  App.$ = (s, r) => (r || document).querySelector(s);
  App.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  App.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  App.dev = (id) => RE.developments.find((d) => d.id === id);
  App.plan = (dev, pid) => dev.plans.find((p) => p.id === pid);
  App.fmt = (n) => n.toFixed(2).replace(".", ",");
  App.mono = '<svg viewBox="0 0 64 80" class="mono" aria-hidden="true"><path d="M8 78V31a24 24 0 0 1 48 0v47"/><path d="M19 67V36l13 15 13-15v31"/><path d="M3 78h58"/></svg>';
  App.onCleanup = (fn) => App.cleanups.push(fn);

  /* ---------- toast ---------- */
  let tt;
  App.toast = (msg) => {
    const t = App.$("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 3200);
  };

  /* ---------- modal ---------- */
  App.modal = (html, opts = {}) => {
    const root = App.$("#modalRoot");
    const el = document.createElement("div");
    el.className = "modal" + (opts.cls ? " " + opts.cls : "");
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    el.innerHTML = opts.raw ? html : `<div class="modal-box ${opts.wide ? "wide" : ""}"><button class="modal-x" aria-label="Fechar">×</button>${html}</div>`;
    if (opts.raw) el.insertAdjacentHTML("afterbegin", '<button class="modal-x" aria-label="Fechar">×</button>');
    root.appendChild(el);
    const prev = document.activeElement;
    const close = () => { el.remove(); document.removeEventListener("keydown", onKey); prev && prev.focus && prev.focus(); opts.onClose && opts.onClose(); };
    const onKey = (e) => { if (e.key === "Escape") close(); opts.onKey && opts.onKey(e); };
    document.addEventListener("keydown", onKey);
    el.addEventListener("click", (e) => { if (e.target === el || e.target.closest(".modal-x")) close(); });
    setTimeout(() => { const f = el.querySelector("input,button:not(.modal-x),select,textarea"); (f || el.querySelector(".modal-x")).focus(); }, 30);
    return { el, close };
  };

  /* ---------- lightbox (galerias e plantas) ---------- */
  App.lightbox = (items, start = 0, opts = {}) => {
    let i = start;
    const m = App.modal(`<div class="lb-stage"></div>
      ${items.length > 1 ? '<button class="lb-nav lb-prev" aria-label="Anterior">‹</button><button class="lb-nav lb-next" aria-label="Próxima">›</button>' : ""}
      <div class="lb-cap"></div>`, { raw: true, cls: "lightbox", onKey: (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); } });
    const stage = m.el.querySelector(".lb-stage"), cap = m.el.querySelector(".lb-cap");
    function render() {
      const it = items[i];
      stage.className = "lb-stage" + (opts.zoom ? " zoomable-wrap" : "");
      stage.innerHTML = `<img class="lb-img" src="${it.src}" alt="${App.esc(it.title || "")}">`;
      cap.innerHTML = `<b>${App.esc(it.title || "")}</b>${App.esc(it.note || "")}`;
      const img = stage.querySelector("img");
      if (opts.zoom) img.addEventListener("click", () => { stage.classList.toggle("zoomable"); });
    }
    function go(d) { i = (i + d + items.length) % items.length; render(); }
    m.el.querySelector(".lb-prev") && m.el.querySelector(".lb-prev").addEventListener("click", () => go(-1));
    m.el.querySelector(".lb-next") && m.el.querySelector(".lb-next").addEventListener("click", () => go(1));
    // swipe
    let sx = null;
    m.el.addEventListener("touchstart", (e) => { if (e.touches.length === 1) sx = e.touches[0].clientX; }, { passive: true });
    m.el.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && !stage.classList.contains("zoomable")) go(dx < 0 ? 1 : -1); sx = null; });
    render();
    return m;
  };

  /* ---------- WhatsApp / contato ---------- */
  App.whats = () => App.store.get("whatsapp", RE.broker.whatsapp);
  App.waLink = (text) => {
    const n = (App.whats() || "").replace(/\D/g, "");
    return n ? `https://wa.me/${n.length <= 11 ? "55" + n : n}?text=${encodeURIComponent(text)}` : null;
  };
  const ctaText = {
    falar: "Olá, Milton! Vim pela sua plataforma e gostaria de conversar.",
    disponibilidade: "Olá, Milton! Gostaria de consultar a disponibilidade de unidades do {dev}.",
    condicoes: "Olá, Milton! Gostaria de receber as condições comerciais do {dev}.",
    agendar: "Olá, Milton! Gostaria de agendar um atendimento.",
    planta: "Olá, Milton! Gostaria de conhecer a planta {plan} do {dev}.",
    apresentacao: "Olá, Milton! Gostaria de receber uma apresentação personalizada do {dev}."
  };
  const ctaTitle = { falar: "Falar com Milton", disponibilidade: "Consultar disponibilidade", condicoes: "Solicitar condições comerciais", agendar: "Agendar atendimento", planta: "Conhecer esta planta", apresentacao: "Receber apresentação personalizada" };
  App.contact = (kind = "falar", ctx = {}) => {
    const d = ctx.dev ? App.dev(ctx.dev) : null;
    const p = d && ctx.plan ? App.plan(d, ctx.plan) : null;
    let text = (ctx.text || ctaText[kind] || ctaText.falar).replace("{dev}", d ? d.name : "empreendimento").replace("{plan}", p ? `${p.name} (${p.areaTxt})` : "");
    const link = App.waLink(text);
    const m = App.modal(`
      <div class="eyebrow">${App.esc(ctaTitle[kind] || "Contato")}</div>
      <h2 class="h3" style="margin:10px 0 6px">Atendimento com Milton Oliveira Júnior</h2>
      <p class="small">Consultoria Imobiliária · CRECI 6627</p>
      <div class="field" style="margin-top:20px"><label for="ctMsg">Mensagem</label><textarea id="ctMsg">${App.esc(text)}</textarea></div>
      <label class="check"><input type="checkbox" id="ctOk"> Autorizo o envio desta mensagem pelo WhatsApp e o contato do corretor para atendimento.</label>
      ${link ? "" : `<div class="demo-banner" style="margin:6px 0 14px"><span class="tag demo">Configuração pendente</span> O número de WhatsApp do corretor ainda não foi cadastrado. Defina-o em Área do corretor › Configurações.</div>`}
      <div class="row" style="margin-top:8px">
        <button class="btn-gold btn-arrow" id="ctGo" ${link ? "" : "disabled style='opacity:.45;cursor:not-allowed'"}>Abrir WhatsApp</button>
        <button class="btn-line" id="ctCopy">Copiar mensagem</button>
      </div>`);
    m.el.querySelector("#ctCopy").onclick = () => App.copy(m.el.querySelector("#ctMsg").value);
    m.el.querySelector("#ctGo").onclick = () => {
      if (!App.waLink("x")) return;
      if (!m.el.querySelector("#ctOk").checked) return App.toast("Marque a autorização para enviar a mensagem.");
      window.open(App.waLink(m.el.querySelector("#ctMsg").value), "_blank", "noopener");
      App.track("cta:" + kind);
    };
  };
  App.copy = (txt) => {
    const done = () => App.toast("Copiado para a área de transferência.");
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
    function fallback() { const t = document.createElement("textarea"); t.value = txt; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (e) { App.toast("Não foi possível copiar."); } t.remove(); }
  };
  App.share = (title, hash) => {
    const url = location.href.split("#")[0] + (hash || location.hash);
    if (location.protocol === "file:") {
      App.copy(url);
      App.toast("Link local copiado. O compartilhamento externo funciona quando a plataforma estiver hospedada.");
      return;
    }
    if (navigator.share) navigator.share({ title, url }).catch(() => {}); else App.copy(url);
  };
  // métricas locais (apenas neste navegador) — alimentam o painel demonstrativo
  App.track = (k) => { const t = App.store.get("track", {}); t[k] = (t[k] || 0) + 1; App.store.set("track", t); };

  /* ---------- tela cheia ---------- */
  App.fullscreen = (el, on) => {
    const d = document;
    const isFs = d.fullscreenElement || d.webkitFullscreenElement;
    if (on === false || (on === undefined && isFs)) { if (isFs) (d.exitFullscreen || d.webkitExitFullscreen).call(d); return false; }
    const t = el || d.documentElement;
    const req = t.requestFullscreen || t.webkitRequestFullscreen;
    if (req) { try { const r = req.call(t); r && r.catch && r.catch(() => {}); } catch (e) {} }
    return true;
  };

  /* ---------- animações de revelação ---------- */
  App.reveal = (root) => {
    const els = App.$$(".reveal", root);
    if (App.reduced || !("IntersectionObserver" in window)) { els.forEach((e) => (e.style.opacity = 1, e.style.transform = "none")); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) {
        const el = en.target, d = +(el.dataset.d || 0);
        gsap.to(el, { opacity: 1, y: 0, duration: 1.1, delay: d, ease: "expo.out" });
        io.unobserve(el);
      }
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
    App.onCleanup(() => io.disconnect());
  };

  /* ---------- roteador ---------- */
  App.routes = [];
  App.route = (re, fn) => App.routes.push([re, fn]);
  App.render = () => {
    App.cleanups.splice(0).forEach((f) => { try { f(); } catch (e) { console.warn(e); } });
    if (window.ScrollTrigger) ScrollTrigger.getAll().forEach((t) => t.kill());
    const hash = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = hash.split("?");
    const q = new URLSearchParams(qs || "");
    const view = App.$("#view");
    for (const [re, fn] of App.routes) {
      const m = path.match(re);
      if (m) {
        view.innerHTML = "";
        document.body.dataset.route = path.split("/")[1] || "home";
        fn(view, m, q);
        App.afterRender(path);
        return;
      }
    }
    location.hash = "#/";
  };
  App.afterRender = (path) => {
    const tb = App.$("#topbar");
    const light = path.startsWith("/encontrar") || /\/(apartamento-3d|maquete|decoracao)$/.test(path);
    tb.classList.toggle("light", light);
    tb.classList.toggle("force", path.startsWith("/corretor") || path.startsWith("/apresentacao"));
    App.$$("#nav a").forEach((a) => a.classList.toggle("on", path.includes(a.dataset.nav)));
    App.$("#nav").classList.remove("open"); App.$("#burger").setAttribute("aria-expanded", "false");
    App.$("#footer").hidden = path.startsWith("/corretor") || path.startsWith("/apresentacao");
    if (!App.keepScroll) window.scrollTo(0, 0);
    App.keepScroll = false;
    App.reveal(App.$("#view"));
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
    App.Present && App.Present.sync();
  };
})();
