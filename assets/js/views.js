/* =========================================================================
   VIEWS — telas públicas da plataforma
   ========================================================================= */
(function () {
  const { $, $$, esc, route, store, toast } = App;
  const B = () => RE.broker;
  const ICON = {
    cube: '<svg viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg>',
    plan: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18"/><path d="M3 12h8v9M11 3v5M15 12h6"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>',
    brush: '<svg viewBox="0 0 24 24"><path d="M4 20c3 0 4-2 4-4l9-9-3-3-9 9c-2 0-4 1-4 4"/></svg>',
    deck: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12"/><path d="M8 20h8M12 16v4"/></svg>'
  };

  /* ---------- helper: monta cena 3D só quando visível ---------- */
  function lazy3D(host, factory) {
    let inst = null;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting && !inst) { $(".v-loading", host) && $(".v-loading", host).remove(); inst = factory(); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(host);
    App.onCleanup(() => { io.disconnect(); inst && inst.dispose && inst.dispose(); });
    return () => inst;
  }
  App.lazy3D = lazy3D;

  /* ======================================================================
     HOME
     ====================================================================== */
  route(/^\/$/, (view) => {
    const d = RE.developments[0];
    view.innerHTML = `
    <section class="hero" id="hero">
      <div class="hero-fallback"></div>
      <div id="heroGL" style="position:absolute;inset:0"></div>
      <div class="hero-grad"></div>
      <div class="hero-in">
        <div class="hero-copy">
          <div class="eyebrow h-in">Real Estate Experience</div>
          <h1 class="h1"><span><i class="h-line">Seu próximo imóvel</i></span><span><i class="h-line">começa com a</i></span><span><i class="h-line"><em>escolha certa.</em></i></span></h1>
          <p class="lead h-in">${esc(B().sub)}</p>
          <div class="hero-cta h-in">
            <a class="btn-gold btn-arrow" href="#/empreendimentos">Explorar empreendimentos</a>
            <a class="btn-ghost" href="#/encontrar">Encontrar meu imóvel</a>
            <button class="btn-ghost" data-cta="falar">Falar com Milton</button>
          </div>
          <div class="hero-sign h-in">${App.mono}<div><b>${esc(B().name)}</b><span>${esc(B().title)} · ${esc(B().creci)}</span></div></div>
        </div>
        <figure class="portrait h-in">
          <div class="arch-img"><img src="assets/img/milton/milton-hero-arco.jpg" alt="Milton Oliveira Júnior"></div>
          <div class="arch"></div>
          <figcaption>Foto provisória · retrato profissional em produção</figcaption>
        </figure>
      </div>
      <div class="scroll-cue">Role</div>
    </section>

    <section class="sec manifesto">
      <div class="wrap">
        <div class="eyebrow reveal">Uma ferramenta de escolha</div>
        <p class="big reveal" data-d=".1" style="margin-top:22px">Comprar um imóvel é uma decisão que se <b>visualiza</b> antes de se assinar. Aqui você entende o espaço, compara as opções e escolhe com <b>segurança</b> — com atendimento próximo do início ao fim.</p>
        <div class="pillars reveal" data-d=".2">
          <div class="pillar"><span class="n">01</span><h4>Visualizar</h4><p>Maquetes 3D conceituais, perspectivas oficiais e imersão nas áreas de lazer.</p></div>
          <div class="pillar"><span class="n">02</span><h4>Comparar</h4><p>Plantas lado a lado, metragens, sacadas, suíte e orientação solar.</p></div>
          <div class="pillar"><span class="n">03</span><h4>Escolher</h4><p>Um assistente que entende seu perfil e explica cada sugestão.</p></div>
          <div class="pillar"><span class="n">04</span><h4>Conversar</h4><p>Atendimento direto com Milton para disponibilidade e condições.</p></div>
        </div>
      </div>
    </section>

    <section class="sec dark feat" id="destaque">
      <div class="wrap grid2">
        <div class="feat-media reveal"><img id="featImg" src="${d.images.towersVertical}" alt="Perspectiva ilustrativa das torres do ${esc(d.name)}"><span class="feat-badge tag c333">${esc(d.status)}</span></div>
        <div>
          <div class="eyebrow reveal">Empreendimento em destaque</div>
          <h2 class="h2 reveal" data-d=".08" style="margin:18px 0 8px">${esc(d.name)}</h2>
          <p class="small reveal" data-d=".12" style="color:rgba(245,241,233,.55)">${esc(d.builder)} · ${esc(d.address)}</p>
          <p class="lead reveal" data-d=".16" style="margin-top:22px">${esc(d.summary)}</p>
          <div class="statline reveal" data-d=".2">
            <div><b>4</b><span>opções de planta</span></div>
            <div><b>2</b><span>quartos, sendo 1 suíte</span></div>
            <div><b>220 m</b><span>de pista de corrida</span></div>
          </div>
          <div class="row reveal" data-d=".26" style="margin-top:34px">
            <a class="btn-gold btn-arrow" href="#/e/${d.id}">Entrar na experiência</a>
            <a class="btn-ghost" href="#/e/${d.id}/maquete">Maquete 3D</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="eyebrow reveal">Ferramentas da plataforma</div>
        <h2 class="h2 reveal" data-d=".08" style="margin-top:16px;max-width:16ch">Tudo o que você precisa para decidir bem.</h2>
        <div class="tools-grid">
          ${tool("#/e/" + d.id + "/maquete", ICON.cube, "Maquete das torres", "Volumetria 3D conceitual com implantação oficial e simulação da evolução da obra.")}
          ${tool("#/e/" + d.id + "/apartamento-3d", ICON.cube, "Apartamento em 3D", "Explore o Layout 1 por dentro: gire, aproxime, oculte paredes e destaque ambientes.")}
          ${tool("#/e/" + d.id + "/plantas", ICON.plan, "Comparador de plantas", "As quatro plantas oficiais lado a lado, com metragens, sacadas e orientação solar.")}
          ${tool("#/encontrar", ICON.spark, "Encontrar meu imóvel", "Responda algumas perguntas e receba sugestões explicadas, sem compromisso.")}
          ${tool("#/e/" + d.id + "/lazer", ICON.sun, "Lazer imersivo", "Piscina, quadras, pista de corrida e espaços sociais em perspectivas oficiais.")}
          ${tool("#/e/" + d.id + "/decoracao", ICON.brush, "Estilos de decoração", "Paletas de estilo aplicadas à maquete e espaço para sugestões de decoração.")}
        </div>
      </div>
    </section>

    <section class="sec cream">
      <div class="wrap about">
        <div class="about-photo reveal"><img src="${B().photos.editorial}" alt="Retrato de Milton Oliveira Júnior"><div class="slot-note">Foto provisória tratada a partir do original. Espaço preparado para o retrato profissional.</div></div>
        <div>
          <div class="eyebrow reveal">Seu consultor</div>
          <h2 class="h2 reveal" data-d=".08" style="margin:16px 0 20px">${esc(B().name)}</h2>
          <p class="lead reveal" data-d=".12">Consultoria imobiliária com atendimento próximo, transparente e personalizado. Cada cliente recebe uma apresentação pensada para o seu momento — seja o primeiro imóvel, a mudança da família ou um novo investimento.</p>
          <p class="lead reveal" data-d=".16" style="margin-top:14px">Esta plataforma reúne os empreendimentos apresentados por Milton, de diferentes construtoras, em um só lugar — com tecnologia para você visualizar e comparar antes de decidir.</p>
          <div class="row reveal" data-d=".2" style="margin-top:28px"><button class="btn btn-arrow" data-cta="agendar">Agendar atendimento</button><span class="tag illu">${esc(B().creci)}</span></div>
        </div>
      </div>
    </section>
    ${ctaBand()}`;
    // entrada
    if (!App.reduced) {
      gsap.set(".h-line", { yPercent: 110 }); gsap.set(".h-in", { opacity: 0, y: 24 });
      const tl = gsap.timeline({ delay: App.firstLoad ? 1.6 : 0.15 });
      tl.to(".h-line", { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" })
        .to(".h-in", { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" }, "-=0.9");
      gsap.to("#featImg", { scale: 1, yPercent: -6, ease: "none", scrollTrigger: { trigger: "#destaque", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".hero-in", { yPercent: -10, opacity: 0.2, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
    }
    const hs = window.HeroScene && HeroScene($("#heroGL"));
    if (hs) { $(".hero-fallback").style.opacity = 0; App.onCleanup(() => hs.dispose()); }
  });
  function tool(href, ic, t, p) { return `<a class="tool reveal" href="${href}"><span class="ic">${ic}</span><h4>${t}</h4><p>${p}</p><span class="go">Abrir →</span></a>`; }
  function ctaBand(devId) {
    return `<section class="sec dark"><div class="wrap cta-band">
      <div class="cta-photo"><img src="${B().photos.editorial}" alt=""></div>
      <div><div class="eyebrow">Atendimento personalizado</div><h2 class="h3" style="margin-top:10px">Vamos encontrar o imóvel certo para você.</h2><p class="small" style="color:rgba(245,241,233,.6);margin-top:6px">${esc(B().name)} · ${esc(B().title)} · ${esc(B().creci)}</p></div>
      <div class="cta-grid">
        <button class="btn-gold" data-cta="falar">Falar com Milton</button>
        <button class="btn-ghost sm" data-cta="disponibilidade" ${devId ? `data-dev="${devId}"` : 'data-dev="castanheira-333"'}>Consultar disponibilidade</button>
        <button class="btn-ghost sm" data-cta="condicoes" data-dev="${devId || "castanheira-333"}">Solicitar condições</button>
        <button class="btn-ghost sm" data-cta="apresentacao" data-dev="${devId || "castanheira-333"}">Receber apresentação</button>
      </div></div></section>`;
  }
  App.ctaBand = ctaBand;

  /* ======================================================================
     PORTFÓLIO
     ====================================================================== */
  route(/^\/empreendimentos$/, (view) => {
    view.innerHTML = `
    <section class="dark page-head"><div class="wrap">
      <div class="eyebrow reveal">Portfólio · Milton Oliveira Júnior</div>
      <h1 class="h1 reveal" data-d=".08" style="margin-top:18px">Empreendimentos</h1>
      <p class="lead reveal" data-d=".14" style="margin-top:20px">Imóveis de diferentes construtoras, apresentados com atendimento independente e personalizado.</p>
    </div></section>
    <section class="sec" style="padding-top:48px"><div class="wrap">
      <div class="portfolio">
        ${RE.developments.map((d) => `
        <a class="card-dev reveal" href="#/e/${d.id}">
          <img src="${d.cover}" alt="Perspectiva ilustrativa do ${esc(d.name)}">
          <span class="status tag c333">${esc(d.status)}</span>
          <div class="cd-in">
            <div class="cd-b">${esc(d.builder)}</div>
            <h3>${esc(d.name)}</h3>
            <p>${esc(d.address)}</p>
            <div class="cd-meta"><span>2 quartos · 1 suíte</span><span>49,41–52,20 m²</span><span>4 plantas</span></div>
          </div>
        </a>`).join("")}
        ${RE.slots.map((s, i) => `<div class="card-slot reveal" data-d="${0.08 * (i + 1)}"><div class="plus">+</div><h4>${esc(s.label)}</h4><p class="small">${esc(s.text)}</p><span class="tag demo">Espaço para futuro cadastro</span></div>`).join("")}
      </div>
      <p class="note" style="margin-top:26px">Somente empreendimentos com material oficial são cadastrados. Os espaços acima demonstram a capacidade de expansão do portfólio.</p>
    </div></section>`;
  });

  /* ======================================================================
     EXPERIÊNCIA DO EMPREENDIMENTO
     ====================================================================== */
  route(/^\/e\/([\w-]+)$/, (view, m) => {
    const d = App.dev(m[1]); if (!d) return (location.hash = "#/empreendimentos");
    const lz = d.leisure;
    view.innerHTML = `<div class="c333">
    <section class="c-hero" id="cHero">
      <div class="layer l-sky" id="lSky"></div>
      <div class="layer l-frame"></div>
      <div class="shutter" id="shutter">${"<i></i>".repeat(6)}</div>
      <div class="c-hero-in">
        <span class="tag c333 ch-in" style="width:max-content">${esc(d.status)}</span>
        <h1 class="ch-in" style="margin-top:22px"><img class="c-logo-img" src="assets/img/castanheira/logo-castanheira-333-oficial.png" alt="Castanheira Três Três Três"></h1>
        <p class="c-by ch-in">Um empreendimento <b>${esc(d.builder)}</b> · ${esc(d.address)}</p>
        <div class="c-broker ch-in"><img src="${B().photos.hero}" alt=""><span><b>Atendimento: ${esc(B().name)}</b>${esc(B().title)} · ${esc(B().creci)}</span></div>
      </div>
      <div class="scroll-cue">Entre</div>
    </section>
    <nav class="c-nav" aria-label="Seções do empreendimento"><div class="c-nav-in">
      <a href="#s-local" data-s>Localização</a><a href="#s-lazer" data-s>Lazer</a><a href="#s-maquete" data-s>Maquete 3D</a><a href="#s-implantacao" data-s>Implantação</a><a href="#s-plantas" data-s>Plantas</a><a href="#s-apto" data-s>Apartamento 3D</a><a href="#s-video" data-s>Vídeo</a><a href="#s-contato" data-s>Atendimento</a>
    </div></nav>

    <section class="c-sec c-wine" id="s-local"><div class="wrap loc">
      <div class="loc-img reveal"><img id="locImg" src="${d.images.location}" alt="Localização ilustrativa do empreendimento"></div>
      <div>
        <div class="eyebrow reveal">Localização</div>
        <h2 class="h2 reveal" data-d=".08" style="margin:16px 0">${esc(d.headline)}</h2>
        <p class="lead reveal" data-d=".12">${esc(d.address)}. Perto do Shopping Castanheira, com compras, lazer e serviços para o dia a dia.</p>
        <ul class="loc-list reveal" data-d=".16" style="margin-top:22px">${d.nearby.map((n) => `<li><span>${esc(n[0])}</span><span>${esc(n[1])}</span></li>`).join("")}</ul>
        <p class="note reveal" style="margin-top:16px;color:rgba(246,242,233,.6)">Imagem e referências de localização reproduzidas do book oficial. Ilustração com futura implantação.</p>
      </div>
    </div></section>

    <section class="c-wine-d story" id="s-lazer">
      <div class="story-pin" id="storyPin"><div class="story-track" id="storyTrack">
        <div class="story-intro"><div class="eyebrow">Lazer e conveniência</div><h2 class="h2">Seu fim de semana começa em casa.</h2><p class="lead">Lazer completo no condomínio — percorra os espaços.</p><a class="btn-ghost sm" href="#/e/${d.id}/lazer" style="width:max-content;color:#fff">Galeria completa</a></div>
        ${lz.filter((x) => x.img).map((x) => `<figure class="story-card"><img src="${x.img}" alt="${esc(x.name)} — perspectiva ilustrativa" loading="lazy"><span class="sc-ill">Perspectiva ilustrativa</span><figcaption class="sc-cap"><div><b>${esc(x.name)}</b><p>${esc(x.desc)}</p></div><span class="sc-n">${x.n === "—" ? "" : x.n}</span></figcaption></figure>`).join("")}
      </div></div>
    </section>

    <section class="c-sec c-cream" id="s-maquete"><div class="wrap">
      <div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:26px">
        <div><div class="eyebrow reveal">Maquete 3D conceitual</div><h2 class="h2 reveal" data-d=".08" style="margin-top:14px;color:var(--c333)">Uma nova perspectiva de morar.</h2></div>
        <a class="btn-line btn-arrow reveal" href="#/e/${d.id}/maquete">Abrir em tela cheia</a>
      </div>
      ${towersViewerHTML(true)}
    </div></section>

    <section class="c-sec c-cream" id="s-implantacao" style="padding-top:0"><div class="wrap">
      <div class="eyebrow reveal">Implantação oficial</div>
      <h2 class="h3 reveal" data-d=".08" style="margin:12px 0 8px;color:var(--c333)">Toque nos números para conhecer cada espaço.</h2>
      <p class="small reveal" data-d=".1">Vista superior com a distribuição das áreas comuns, acessos e circulação interna (torres ocultas).</p>
      <div class="floorplate reveal" id="implant" style="margin-top:20px"><img src="${d.images.siteTexture}" alt="Implantação ilustrativa do empreendimento">
        ${lz.map((x) => (x.pos || []).map((p) => `<button class="label3d" style="transform:translate(-50%,-50%);left:${p[0]}%;top:${p[1]}%" data-lz="${esc(x.name)}" aria-label="${esc(x.name)}">${x.n === "—" ? "G" : x.n}<span class="tip">${esc(x.name)}</span></button>`).join("")).join("")}
      </div>
      <p class="note" style="margin-top:12px">Implantação ilustrativa reproduzida do book oficial.</p>
    </div></section>

    <section class="c-sec c-wine" id="s-plantas"><div class="wrap">
      <div class="grid2" style="align-items:end">
        <div><div class="eyebrow reveal">Apartamentos</div><h2 class="h2 reveal" data-d=".08" style="margin-top:14px">O espaço certo para uma nova fase.</h2></div>
        <p class="lead reveal" data-d=".12">4 opções de planta. 2 quartos, sendo 1 suíte. De 49,41 m² a 52,20 m². ${d.floorplate.perFloor} apartamentos por pavimento.</p>
      </div>
      <div class="tools-grid g4">
        ${d.plans.map((p) => `<a class="tool reveal" href="#/e/${d.id}/plantas?p=${p.id}" style="background:#fff;color:#2a1012"><img src="${p.img}" alt="${esc(p.name)}" style="border-radius:8px;aspect-ratio:4/3;object-fit:contain;background:#fff"><h4 style="color:var(--c333)">${esc(p.name)} · ${esc(p.areaTxt)}</h4><p>${esc(p.tagline)} · ${p.balconies === 0 ? "sem sacada" : p.balconies + (p.balconies > 1 ? " sacadas" : " sacada")}</p><span class="go">Ver e comparar →</span></a>`).join("")}
      </div>
    </div></section>

    <section class="c-sec c-cream" id="s-apto"><div class="wrap">
      <div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:26px">
        <div><div class="eyebrow reveal">Apartamento em 3D · Layout 1</div><h2 class="h2 reveal" data-d=".08" style="margin-top:14px;color:var(--c333)">Entre antes de entrar.</h2></div>
        <a class="btn-line btn-arrow reveal" href="#/e/${d.id}/apartamento-3d">Abrir em tela cheia</a>
      </div>
      ${aptViewerHTML()}
      <div class="row" style="margin-top:18px"><a class="btn-line sm" href="#/e/${d.id}/decoracao">Estilos de decoração</a><button class="btn-line sm" data-cta="planta" data-dev="${d.id}" data-plan="L1">Conhecer esta planta</button></div>
    </div></section>

    <section class="c-sec c-cream" style="padding-top:0"><div class="wrap">
      <div class="eyebrow reveal">Para cada perfil</div>
      <h2 class="h3 reveal" data-d=".08" style="margin-top:12px;color:var(--c333)">O que o Castanheira 333 oferece para você</h2>
      <div class="profiles">
        ${profile("Família com crianças", "Parquinho infantil, brinquedoteca e piscina infantil dentro do condomínio.", ["Parquinho com 2 escorregadores", "Brinquedoteca", "Piscina infantil"])}
        ${profile("Vida ativa", "Esporte sem sair de casa.", ["Pista de corrida de 220 m", "Quadra poliesportiva", "Quadra de beach tennis"])}
        ${profile("Receber bem", "Espaços para reunir amigos e família.", ["Dois salões de festas com cozinha", "Espaços gourmet", "Churrasqueira"])}
        ${profile("Praticidade", "Comodidades do dia a dia.", ["Conveniência no condomínio", "Edifício garagem com vagas cobertas", "Perto do Shopping Castanheira"])}
      </div>
    </div></section>

    <section class="c-sec c-wine-d" id="s-video"><div class="wrap">
      <div class="eyebrow reveal">Vídeo · 15 segundos</div>
      <h2 class="h2 reveal" data-d=".08" style="margin:14px 0 26px">Uma nova perspectiva de morar.</h2>
      ${videoHTML(d)}
    </div></section>
    <div id="s-contato">${ctaBand(d.id)}</div>
    </div>
    <div class="m-cta"><button class="btn-gold" data-cta="disponibilidade" data-dev="${d.id}">Consultar disponibilidade</button></div>`;

    // abertura cinematográfica
    if (!App.reduced) {
      gsap.set(".ch-in", { opacity: 0, y: 30 });
      gsap.timeline({ delay: 0.1 })
        .fromTo("#lSky", { scale: 1.25 }, { scale: 1.06, duration: 2.6, ease: "expo.out" }, 0)
        .to("#shutter i", { scaleY: 0, duration: 1.1, stagger: { each: 0.07, from: "center" }, ease: "expo.inOut" }, 0)
        .to(".ch-in", { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, 0.7);
      gsap.to("#lSky", { yPercent: 12, ease: "none", scrollTrigger: { trigger: "#cHero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".c-hero-in", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { trigger: "#cHero", start: "40% top", end: "bottom top", scrub: true } });
      gsap.fromTo("#locImg", { scale: 1.18, xPercent: -3 }, { scale: 1.02, xPercent: 2, ease: "none", scrollTrigger: { trigger: "#s-local", start: "top bottom", end: "bottom top", scrub: true } });
    } else $("#shutter").remove();
    storyScroll();
    // navegação de seções
    $$(".c-nav a").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const t = $(a.getAttribute("href")); t && window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 120, behavior: App.reduced ? "auto" : "smooth" }); }));
    const secs = $$(".c-nav a").map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const onS = () => { let cur = null; secs.forEach((s) => { if (s.getBoundingClientRect().top < 200) cur = s.id; }); $$(".c-nav a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur)); };
    addEventListener("scroll", onS, { passive: true }); App.onCleanup(() => removeEventListener("scroll", onS));
    // implantação 2D
    $$("#implant .label3d").forEach((b) => b.addEventListener("click", () => leisureModal(d.leisure.find((x) => x.name === b.dataset.lz))));
    mountTowers(d, true);
    mountApt();
  });
  function profile(t, p, li) { return `<div class="profile reveal"><h4>${t}</h4><p>${p}</p><ul>${li.map((x) => `<li>${x}</li>`).join("")}</ul></div>`; }
  function videoHTML(d) {
    return `<div class="video-pair">
      <div class="video-wrap reveal"><video controls playsinline preload="metadata" poster="${d.video.poster}" src="${d.video.horizontal}"></video></div>
      <div class="video-wrap reveal" data-d=".08"><video controls playsinline preload="metadata" poster="${d.video.posterV}" src="${d.video.vertical}"></video></div>
    </div>
    <p class="note" style="margin-top:14px;color:rgba(246,242,233,.6)">Vídeo em motion design com as perspectivas oficiais (animação de imagens, não filmagem real). Trilha sonora sintetizada, sem direitos de terceiros. Versões 1920×1080 e 1080×1920 disponíveis na pasta <i>assets/video</i>.</p>`;
  }
  App.videoHTML = videoHTML;

  function storyScroll() {
    const pin = $("#storyPin"), track = $("#storyTrack");
    if (!pin) return;
    if (App.reduced || App.isMobile()) {
      pin.style.height = "auto"; pin.style.padding = "80px 0";
      track.style.cssText = "overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding-bottom:12px";
      $$(".story-card,.story-intro", track).forEach((c) => (c.style.scrollSnapAlign = "start"));
      return;
    }
    const dist = () => track.scrollWidth - innerWidth + 80;
    gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
    $$(".story-card img", track).forEach((img) => gsap.fromTo(img, { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => "+=" + dist(), scrub: true } }));
  }

  /* ---------- viewers ---------- */
  function towersViewerHTML(compact) {
    return `<div class="viewer reveal" id="towersV" ${compact ? "" : 'style="height:calc(100svh - var(--topbar) - 40px);max-height:none"'}>
      <div class="v-loading">Preparando a maquete…</div>
      <div class="v-ui">
        <div class="v-top">
          <div class="v-badge"><b>Maquete conceitual ilustrativa</b>Volumetria, pavimentos e posição das torres são conceituais. Terreno com a implantação oficial do book.</div>
          <div class="v-tools">
            <button class="v-btn" data-tv="orbit">360°</button><button class="v-btn" data-tv="top">Superior</button><button class="v-btn" data-tv="front">Frontal</button><button class="v-btn" data-tv="side">Lateral</button><button class="v-btn" data-tv="street">Pedestre</button>
            <button class="v-btn" data-tt="towers" aria-pressed="true">Torres</button><button class="v-btn" data-tt="marks" aria-pressed="true">Áreas comuns</button><button class="v-btn" data-full>Tela cheia</button>
          </div>
        </div>
        <div class="v-bottom">
          <div class="timeline">
            <div class="tl-head"><span>Evolução da obra · simulação ilustrativa</span><b id="tlLabel">Empreendimento finalizado</b></div>
            <input type="range" id="tlRange" min="0" max="5" step="0.01" value="5" aria-label="Etapa da simulação da obra">
            <div class="tl-steps">${["Terreno", "Fundação", "Estrutura", "Torres", "Fachada", "Finalizado"].map((s, i) => `<button data-step="${i}">${s}</button>`).join("")}</div>
          </div>
          <span class="v-hint">Arraste para girar · role/pinça para zoom · botão direito/2 dedos para mover</span>
        </div>
      </div>
    </div>
    <p class="note" style="margin-top:12px">A simulação não representa o andamento real da obra, cronograma oficial ou método construtivo. Sem arquivos técnicos (DWG/BIM), o modelo é uma representação conceitual.</p>`;
  }
  const STEPS = ["Terreno", "Fundação", "Estrutura", "Desenvolvimento das torres", "Fachada", "Empreendimento finalizado"];
  function mountTowers(d, compact) {
    const host = $("#towersV"); if (!host) return;
    let api = null;
    const get = lazy3D(host, () => (api = TowersScene(host, { onLeisure: leisureModal, autoRotate: true })));
    const range = $("#tlRange", host), label = $("#tlLabel", host);
    const setP = (p, animate) => {
      const a = api || get(); if (!a) return;
      const upd = (x) => { range.value = x; a.setProgress(+x); label.textContent = STEPS[Math.round(+x)]; $$(".tl-steps button", host).forEach((b, i) => b.classList.toggle("on", i === Math.round(+x))); };
      if (animate && !App.reduced) { const o = { v: +range.value }; gsap.to(o, { v: p, duration: Math.abs(p - o.v) * 0.9 + 0.4, ease: "power2.inOut", onUpdate: () => upd(o.v) }); }
      else upd(p);
    };
    range.addEventListener("input", () => setP(+range.value));
    $$(".tl-steps button", host).forEach((b) => b.addEventListener("click", () => setP(+b.dataset.step, true)));
    $$("[data-tv]", host).forEach((b) => b.addEventListener("click", () => { const a = api || get(); if (!a) return; if (b.dataset.tv === "orbit") { a.view("orbit"); setTimeout(() => a.rotate(true), 1600); } else a.view(b.dataset.tv); }));
    $$("[data-tt]", host).forEach((b) => b.addEventListener("click", () => { const a = api || get(); if (!a) return; const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); b.dataset.tt === "towers" ? a.toggleTowers(on) : a.toggleMarks(on); }));
    fullBtn(host);
    App.towersAPI = () => api || get();
    App.towersSetP = setP;
  }
  function fullBtn(host) {
    const b = $("[data-full]", host); if (!b) return;
    b.addEventListener("click", () => {
      const on = !host.classList.contains("full");
      host.classList.toggle("full", on); b.textContent = on ? "Fechar" : "Tela cheia";
      document.body.style.overflow = on ? "hidden" : "";
      if (on) App.fullscreen(document.documentElement, true);
    });
    App.onCleanup(() => (document.body.style.overflow = ""));
  }
  function aptViewerHTML(full) {
    const R = ApartmentScene.ROOMS;
    return `<div class="viewer reveal" id="aptV" ${full ? 'style="height:calc(100svh - var(--topbar) - 40px);max-height:none"' : ""}>
      <div class="v-loading">Montando o apartamento…</div>
      <div class="v-ui">
        <div class="v-top">
          <div class="v-badge"><b>Maquete conceitual · Layout 1</b>Maquete conceitual ilustrativa baseada na planta e na perspectiva do book (págs. 18 e 22). Dimensões aproximadas; mobiliário sugerido.</div>
          <div class="v-tools">
            <button class="v-btn" data-av="iso">Visão geral</button><button class="v-btn" data-av="top">Superior</button><button class="v-btn" data-av="front">Frontal</button><button class="v-btn" data-av="side">Lateral</button><button class="v-btn" data-av="inside">Interior</button>
            <button class="v-btn" data-aw="full">Paredes</button><button class="v-btn on" data-aw="cut">Cortadas</button><button class="v-btn" data-aw="off">Sem paredes</button><button class="v-btn" data-full>Tela cheia</button>
          </div>
        </div>
        <div class="v-bottom">
          <div>
            <div class="v-info" id="aptInfo"></div>
            <div class="v-rooms" style="margin-top:10px">${R.map((r) => `<button class="v-btn" data-room="${r.id}">${r.n} · ${r.name}</button>`).join("")}</div>
          </div>
          <span class="v-hint">Toque em um ambiente para destacar</span>
        </div>
      </div>
    </div>`;
  }
  function mountApt(style) {
    const host = $("#aptV"); if (!host) return;
    let api = null;
    const info = $("#aptInfo", host);
    const get = lazy3D(host, () => (api = ApartmentScene(host, {
      style: style || store.get("aptStyle", "contemporaneo"),
      onWalls: (m) => $$("[data-aw]", host).forEach((x) => x.classList.toggle("on", x.dataset.aw === m)),
      onSelect: (r) => {
        $$("[data-room]", host).forEach((b) => b.classList.toggle("on", r && b.dataset.room === r.id));
        if (r) { info.innerHTML = `<b>${r.n} · ${esc(r.name)}</b>${esc(r.desc)}<div style="margin-top:10px"><button class="v-btn" data-av="iso">Voltar à visão geral</button></div>`; info.classList.add("show"); $("[data-av]", info).onclick = () => api.view("iso"); }
        else info.classList.remove("show");
      }
    })));
    const A = () => api || get();
    $$("[data-av]", host).forEach((b) => b.addEventListener("click", () => A() && A().view(b.dataset.av)));
    $$("[data-aw]", host).forEach((b) => b.addEventListener("click", () => { if (!A()) return; A().setWalls(b.dataset.aw); $$("[data-aw]", host).forEach((x) => x.classList.toggle("on", x === b)); }));
    $$("[data-room]", host).forEach((b) => b.addEventListener("click", () => A() && A().select(b.dataset.room)));
    fullBtn(host);
    App.aptAPI = A;
  }

  function leisureModal(x) {
    if (!x) return;
    if (x.img) App.lightbox([{ src: x.img, title: (x.n !== "—" ? x.n + " · " : "") + x.name, note: x.desc + " — Perspectiva ilustrativa." }]);
    else App.modal(`<div class="eyebrow">${esc(x.n)} · Área comum</div><h3 class="h3" style="margin:10px 0">${esc(x.name)}</h3><p class="lead">${esc(x.desc)}</p><p class="note" style="margin-top:16px">O book não traz perspectiva específica deste espaço; sua posição consta na implantação oficial.</p>`);
  }

  /* ======================================================================
     MAQUETE (tela cheia)
     ====================================================================== */
  route(/^\/e\/([\w-]+)\/maquete$/, (view, m, q) => {
    const d = App.dev(m[1]);
    view.innerHTML = `<section class="c333 c-cream" style="padding:calc(var(--topbar) + 20px) var(--pad) 40px">
      <div class="row" style="justify-content:space-between;margin-bottom:16px"><div><a href="#/e/${d.id}" class="small" style="text-decoration:none">← ${esc(d.name)}</a><h1 class="h3" style="color:var(--c333);margin-top:6px">Maquete das torres & evolução da obra</h1></div><button class="btn-line sm" data-cta="disponibilidade" data-dev="${d.id}">Consultar disponibilidade</button></div>
      ${towersViewerHTML(false)}
    </section>`;
    mountTowers(d, false);
    if (q.get("evolucao")) setTimeout(() => { App.towersSetP(0); setTimeout(() => App.towersSetP(5, true), 900); }, 1200);
  });

  /* ======================================================================
     APARTAMENTO 3D (tela cheia)
     ====================================================================== */
  route(/^\/e\/([\w-]+)\/apartamento-3d$/, (view, m, q) => {
    const d = App.dev(m[1]);
    view.innerHTML = `<section class="c333 c-cream" style="padding:calc(var(--topbar) + 20px) var(--pad) 40px">
      <div class="row" style="justify-content:space-between;margin-bottom:16px"><div><a href="#/e/${d.id}" class="small" style="text-decoration:none">← ${esc(d.name)}</a><h1 class="h3" style="color:var(--c333);margin-top:6px">Apartamento 3D · Layout 1 · 52,20 m²</h1></div>
      <div class="row"><select id="styleSel" class="btn-line sm" aria-label="Paleta de estilo">${Object.entries(ApartmentScene.STYLES).map(([k, s]) => `<option value="${k}">Paleta: ${s.label}</option>`).join("")}</select><button class="btn-line sm" data-cta="planta" data-dev="${d.id}" data-plan="L1">Conhecer esta planta</button></div></div>
      ${aptViewerHTML(true)}
      <div class="grid2" style="margin-top:34px;align-items:start">
        <figure><img src="${d.plans[0].img}" alt="Planta ilustrativa Layout 1" style="border-radius:12px;background:#fff;cursor:zoom-in" id="refPlan"><figcaption class="note" style="margin-top:8px">Referência oficial: planta ilustrativa Layout 1 (book, pág. 18).</figcaption></figure>
        <figure><img src="${d.images.model3d}" alt="Perspectiva 3D oficial Layout 1" style="border-radius:12px;cursor:zoom-in" id="refModel"><figcaption class="note" style="margin-top:8px">Referência oficial: maquete 3D · vista geral (book, pág. 22). Perspectiva ilustrativa.</figcaption></figure>
      </div>
    </section>`;
    const st = q.get("estilo") || store.get("aptStyle", "contemporaneo");
    $("#styleSel").value = st;
    mountApt(st);
    $("#styleSel").addEventListener("change", (e) => { store.set("aptStyle", e.target.value); App.aptAPI() && App.aptAPI().setStyle(e.target.value); });
    $("#refPlan").onclick = () => App.lightbox([{ src: d.plans[0].img, title: "Layout 1 · 52,20 m²", note: "Planta ilustrativa." }], 0, { zoom: true });
    $("#refModel").onclick = () => App.lightbox([{ src: d.images.model3d, title: "Maquete 3D · Vista geral", note: "Perspectiva ilustrativa. Mobiliário e decoração sugeridos." }]);
  });

  /* ======================================================================
     PLANTAS — comparador
     ====================================================================== */
  route(/^\/e\/([\w-]+)\/plantas$/, (view, m, q) => {
    const d = App.dev(m[1]);
    let cur = q.get("p") || store.get("lastPlan", "L1");
    if (!App.plan(d, cur)) cur = "L1";
    const maxA = Math.max(...d.plans.map((p) => p.area)), minA = Math.min(...d.plans.map((p) => p.area));
    view.innerHTML = `<div class="c333">
    <section class="c-wine" style="padding:calc(var(--topbar) + 50px) 0 40px"><div class="wrap">
      <a href="#/e/${d.id}" class="small" style="text-decoration:none;color:rgba(246,242,233,.7)">← ${esc(d.name)}</a>
      <h1 class="h2" style="margin-top:12px">Compare as quatro plantas.</h1>
      <p class="lead" style="margin-top:12px">2 quartos, sendo 1 suíte, em todas as opções. Escolha pela metragem, pelas sacadas e pela posição no pavimento.</p>
    </div></section>
    <section class="c-cream" style="padding:36px 0 70px"><div class="wrap">
      <div class="plans-tabs" role="tablist">${d.plans.map((p) => `<button class="plan-tab" role="tab" data-p="${p.id}"><b>${esc(p.name)}</b><span>${esc(p.areaTxt)} · ${esc(p.tagline)}</span></button>`).join("")}</div>
      <div class="plan-main">
        <div class="plan-figure" id="pFig"><img id="pImg" alt=""><span class="zoom-hint">Toque para ampliar</span></div>
        <div class="plan-side" id="pSide"></div>
      </div>

      <div class="grid2" style="margin-top:60px;align-items:start">
        <div>
          <div class="eyebrow">Pavimento tipo · finais e orientação solar</div>
          <h3 class="h3" style="margin:10px 0 16px;color:var(--c333)">Onde fica a sua planta</h3>
          <div class="floorplate" id="fPlate"><img src="${d.images.floorplate}" alt="Pavimento tipo com finais e orientação solar">${Object.entries(d.floorplate.finals).map(([f, p]) => `<span class="hot" data-f="${f}" style="left:${p[0]}%;top:${p[1]}%"></span>`).join("")}</div>
          <p class="note" style="margin-top:10px">${esc(d.floorplate.note)} ${esc(d.floorplate.reading)}</p>
        </div>
        <div>
          <div class="eyebrow">Diferenças de metragem</div>
          <h3 class="h3" style="margin:10px 0 16px;color:var(--c333)">Área privativa por planta</h3>
          <div class="diffbar" id="diffbar">${d.plans.map((p) => `<div class="bar" data-p="${p.id}"><span>${esc(p.name)}</span><div class="track"><div class="fill" style="width:${(40 + ((p.area - minA) / (maxA - minA)) * 60).toFixed(1)}%"></div></div><b>${esc(p.areaTxt)}</b></div>`).join("")}</div>
          <p class="note">Barras em escala relativa para evidenciar diferenças. Diferença entre a maior e a menor planta: ${App.fmt(maxA - minA)} m².</p>
        </div>
      </div>

      <div style="margin-top:60px">
        <div class="eyebrow">Comparar lado a lado</div>
        <h3 class="h3" style="margin:10px 0 0;color:var(--c333)">Escolha duas opções</h3>
        <div class="compare" id="cmp"></div>
        <div class="panel" style="margin-top:16px" id="cmpTable"></div>
      </div>
    </div></section></div>`;

    const favs = () => store.get("favPlans", []);
    function renderMain() {
      const p = App.plan(d, cur);
      store.set("lastPlan", cur); App.track("plan:" + cur);
      $$(".plan-tab").forEach((b) => { b.classList.toggle("on", b.dataset.p === cur); b.setAttribute("aria-selected", b.dataset.p === cur); });
      const img = $("#pImg"); img.style.opacity = 0; img.onload = () => (img.style.opacity = 1); img.src = p.img; img.alt = `Planta ilustrativa ${p.name}`;
      const isFav = favs().includes(cur);
      $("#pSide").innerHTML = `
        <h3>${esc(p.name)}</h3><div class="area">${p.areaTxt.replace(" m²", "")}<small>m²</small></div>
        <dl class="kv"><dt>Quartos</dt><dd>2, sendo 1 suíte</dd><dt>Banheiros</dt><dd>${p.baths}</dd><dt>Sacadas</dt><dd>${esc(p.balconyTxt)}</dd>${p.extra.map((e) => `<dt>Destaque</dt><dd>${esc(e)}</dd>`).join("")}<dt>Finais</dt><dd>${p.finals.join(" e ")}</dd><dt>Sol</dt><dd>${esc(p.sunTxt)}</dd></dl>
        <div class="small" style="margin-bottom:6px">Ambientes da planta</div>
        <ul class="rooms-list">${p.rooms.map((r, i) => `<li><b>${i + 1}</b>${esc(r)}</li>`).join("")}</ul>
        <div class="row">
          <button class="btn-line sm fav" id="favBtn" aria-pressed="${isFav}">${isFav ? "★ Favorita" : "☆ Salvar favorita"}</button>
          <button class="btn-line sm" id="shareBtn">Compartilhar</button>
          ${p.id === "L1" ? `<a class="btn-line sm" href="#/e/${d.id}/apartamento-3d">Ver em 3D</a>` : ""}
        </div>
        <div class="row" style="margin-top:10px"><button class="btn sm btn-arrow" data-cta="planta" data-dev="${d.id}" data-plan="${p.id}" style="background:var(--c333)">Conhecer esta planta</button><button class="btn-line sm" data-cta="disponibilidade" data-dev="${d.id}">Disponibilidade</button></div>
        <p class="note" style="margin-top:14px">Planta ilustrativa do book oficial. A confirmação de finais e orientação depende do quadro oficial de vendas.</p>`;
      $("#favBtn").onclick = () => { let f = favs(); f = f.includes(cur) ? f.filter((x) => x !== cur) : f.concat(cur); store.set("favPlans", f); renderMain(); toast(f.includes(cur) ? "Planta salva como favorita neste dispositivo." : "Removida das favoritas."); };
      $("#shareBtn").onclick = () => App.share(`${d.name} · ${p.name}`, `#/e/${d.id}/plantas?p=${p.id}`);
      $$("#fPlate .hot").forEach((h) => h.classList.toggle("on", p.finals.includes(h.dataset.f)));
      $$("#diffbar .bar").forEach((b) => b.classList.toggle("cur", b.dataset.p === cur));
      history.replaceState(null, "", `#/e/${d.id}/plantas?p=${cur}`);
    }
    $$(".plan-tab").forEach((b) => b.addEventListener("click", () => { cur = b.dataset.p; renderMain(); }));
    $("#pFig").addEventListener("click", () => { const i = d.plans.findIndex((p) => p.id === cur); App.lightbox(d.plans.map((p) => ({ src: p.img, title: `${p.name} · ${p.areaTxt}`, note: "Planta ilustrativa. Toque na imagem para ampliar." })), i, { zoom: true }); });
    $("#fPlate").addEventListener("click", () => App.lightbox([{ src: d.images.floorplate, title: "Pavimento tipo", note: d.floorplate.note }], 0, { zoom: true }));
    // comparação
    let A = cur, Bp = cur === "L1" ? "L2" : "L1";
    function renderCmp() {
      const col = (id, k) => { const p = App.plan(d, id); return `<div class="cmp-col"><select data-k="${k}" aria-label="Planta ${k}">${d.plans.map((x) => `<option value="${x.id}" ${x.id === id ? "selected" : ""}>${x.name} · ${x.areaTxt}</option>`).join("")}</select><img src="${p.img}" alt="Planta ${esc(p.name)}" data-zoom="${p.id}"></div>`; };
      $("#cmp").innerHTML = col(A, "a") + col(Bp, "b");
      $$("#cmp select").forEach((s) => s.addEventListener("change", () => { if (s.dataset.k === "a") A = s.value; else Bp = s.value; renderCmp(); }));
      $$("#cmp img").forEach((im) => im.addEventListener("click", () => { const p = App.plan(d, im.dataset.zoom); App.lightbox([{ src: p.img, title: p.name + " · " + p.areaTxt }], 0, { zoom: true }); }));
      const a = App.plan(d, A), b = App.plan(d, Bp), diff = a.area - b.area;
      const r = (lbl, va, vb) => `<tr><td>${lbl}</td><td style="text-align:center">${va}</td><td>${vb}</td></tr>`;
      $("#cmpTable").innerHTML = `<table class="cmp-table"><tr><td></td><td style="text-align:center"><b>${a.name}</b></td><td><b>${b.name}</b></td></tr>
        ${r("Área privativa", a.areaTxt, b.areaTxt)}${r("Quartos", "2 (1 suíte)", "2 (1 suíte)")}${r("Banheiros", a.baths, b.baths)}
        ${r("Sacadas", a.balconyTxt, b.balconyTxt)}${r("Destaques", a.extra.join(", ") || "—", b.extra.join(", ") || "—")}${r("Finais", a.finals.join(", "), b.finals.join(", "))}${r("Orientação (book)", a.sun, b.sun)}</table>
        <p class="small" style="margin-top:12px">${A === Bp ? "Selecione plantas diferentes para comparar." : `O ${esc(a.name)} tem <b class="${diff >= 0 ? "plus" : "minus"}">${diff >= 0 ? "+" : "−"}${App.fmt(Math.abs(diff))} m²</b> em relação ao ${esc(b.name)}.`}</p>`;
    }
    renderMain(); renderCmp();
  });

  /* ======================================================================
     LAZER — galeria imersiva
     ====================================================================== */
  route(/^\/e\/([\w-]+)\/lazer$/, (view, m) => {
    const d = App.dev(m[1]);
    const items = d.leisure;
    const span = ["w8", "", "", "w6", "w6", "", "", "", "w8", "", "w6", "w6"];
    const filters = [["todos", "Todos"], ["familia", "Família"], ["criancas", "Crianças"], ["esporte", "Esporte"], ["social", "Receber"], ["praticidade", "Praticidade"]];
    view.innerHTML = `<div class="c333"><section class="c-wine-d" style="padding:calc(var(--topbar) + 50px) 0 40px"><div class="wrap">
      <a href="#/e/${d.id}" class="small" style="text-decoration:none;color:rgba(246,242,233,.7)">← ${esc(d.name)}</a>
      <h1 class="h2" style="margin-top:12px">Lazer e conveniência</h1>
      <p class="lead" style="margin-top:12px">Perspectivas oficiais do book. Filtre pelo que é mais importante para você.</p>
      <div class="filter-row">${filters.map(([k, l], i) => `<button class="chip ${i ? "" : "on"}" data-f="${k}">${l}</button>`).join("")}</div>
    </div></section>
    <section class="c-cream" style="padding:30px 0 80px"><div class="wrap"><div class="leisure-grid" id="lzGrid">
      ${items.map((x, i) => x.img
        ? `<button class="lz ${span[i] || ""} reveal" data-i="${i}" data-tags="${x.tags.join(" ")}"><img src="${x.img}" alt="${esc(x.name)}" loading="lazy"><span class="lz-n">${x.n === "—" ? "" : x.n}</span><span class="lz-cap"><b>${esc(x.name)}</b><span>${esc(x.desc)}</span></span></button>`
        : `<button class="lz noimg ${span[i] || ""} reveal" data-i="${i}" data-tags="${x.tags.join(" ")}"><span class="ph"></span><span class="lz-n">${x.n}</span><span class="lz-cap" style="background:none"><b>${esc(x.name)}</b><span>Posição indicada na implantação oficial. Sem perspectiva específica no book.</span></span></button>`).join("")}
    </div><p class="note" style="margin-top:18px">Todas as imagens são perspectivas ilustrativas reproduzidas do book oficial do empreendimento.</p></div></section></div>${ctaBand(d.id)}`;
    const withImg = items.filter((x) => x.img);
    $$("#lzGrid .lz").forEach((b) => b.addEventListener("click", () => {
      const x = items[+b.dataset.i];
      if (!x.img) return leisureModal(x);
      App.lightbox(withImg.map((y) => ({ src: y.img, title: (y.n !== "—" ? y.n + " · " : "") + y.name, note: y.desc + " — Perspectiva ilustrativa." })), withImg.indexOf(x));
    }));
    $$(".filter-row .chip").forEach((c) => c.addEventListener("click", () => {
      $$(".filter-row .chip").forEach((x) => x.classList.toggle("on", x === c));
      $$("#lzGrid .lz").forEach((b) => { const show = c.dataset.f === "todos" || b.dataset.tags.includes(c.dataset.f); b.style.display = show ? "" : "none"; });
    }));
  });

  /* ======================================================================
     DECORAÇÃO — estilos
     ====================================================================== */
  route(/^\/e\/([\w-]+)\/decoracao$/, (view, m) => {
    const d = App.dev(m[1]);
    const ST = ApartmentScene.STYLES;
    const ext = store.get("decorImages", {}); // imagens produzidas externamente (URLs)
    let cur = store.get("aptStyle", "contemporaneo"), room = "sala";
    view.innerHTML = `<div class="c333"><section class="c-cream" style="padding:calc(var(--topbar) + 40px) 0 70px"><div class="wrap">
      <a href="#/e/${d.id}" class="small" style="text-decoration:none">← ${esc(d.name)}</a>
      <h1 class="h2" style="margin:12px 0 8px;color:var(--c333)">Estilos de decoração</h1>
      <p class="lead">Visualize possibilidades para a sala e a cozinha do Layout 1 — sem alterar paredes, dimensões ou elementos estruturais.</p>
      <div class="demo-banner" style="margin-top:18px"><span class="tag demo">Módulo demonstrativo</span> Este protótipo não possui geração de imagens por IA integrada. As paletas são aplicadas na maquete 3D conceitual, e cada estilo tem um espaço pronto para receber a imagem produzida externamente.</div>
      <div class="decor" style="margin-top:10px">
        <div>
          <div class="row" style="margin-bottom:12px"><button class="chip on" data-room="sala">Sala e cozinha</button><button class="chip" data-room="jantar">Estar e jantar</button></div>
          <div class="decor-stage" id="dStage"></div>
          <p class="note" style="margin-top:10px">Imagem base: perspectiva ilustrativa oficial (book, págs. 16 e 23). Sugestões de decoração são ilustrativas.</p>
        </div>
        <div id="dSide"></div>
      </div>
    </div></section></div>`;
    const base = { sala: d.images.living, jantar: d.images.living2 };
    function render() {
      const s = ST[cur], key = cur + ":" + room, src = ext[key];
      $("#dStage").innerHTML = `<img src="${src || base[room]}" alt="Ambiente ${room}">${src ? "" : '<span class="base-tag tag illu" style="background:rgba(255,255,255,.9)">Perspectiva oficial · ilustrativa</span>'}${src ? `<span class="stamp tag illu" style="background:rgba(255,255,255,.9)">Sugestão ilustrativa de decoração · ${s.label}</span>` : `<div class="slot"><span class="tag demo">Aguardando imagem</span><b>${s.label}</b><span class="small" style="color:rgba(245,241,233,.75);max-width:44ch">A imagem decorada neste estilo será produzida externamente a partir desta perspectiva e inserida aqui. Enquanto isso, veja a paleta aplicada na maquete 3D.</span><a class="btn-gold sm" href="#/e/${d.id}/apartamento-3d?estilo=${cur}">Ver paleta na maquete 3D</a></div>`}`;
      $("#dSide").innerHTML = Object.entries(ST).map(([k, v]) => `<button class="style-btn ${k === cur ? "on" : ""}" data-s="${k}"><b>${v.label}</b><div class="swatches">${["floor", "wall", "wood", "fabric", "accent"].map((c) => `<i style="background:${v[c]}"></i>`).join("")}</div></button>`).join("") +
        `<details style="margin-top:14px"><summary class="small" style="cursor:pointer">Briefing para geração externa (${ST[cur].label})</summary><pre class="prompt" id="pr">${esc(brief(cur, room))}</pre><button class="btn-line sm" id="cpPr" style="margin-top:8px">Copiar briefing</button></details>
         <details style="margin-top:10px"><summary class="small" style="cursor:pointer">Inserir imagem produzida (URL ou caminho local)</summary><div class="field" style="margin-top:8px"><input id="extUrl" placeholder="assets/img/decoracao/${cur}-${room}.jpg" value="${esc(ext[key] || "")}"></div><button class="btn-line sm" id="saveExt">Salvar neste dispositivo</button></details>`;
      $$(".style-btn").forEach((b) => b.onclick = () => { cur = b.dataset.s; store.set("aptStyle", cur); render(); });
      $("#cpPr").onclick = () => App.copy($("#pr").textContent);
      $("#saveExt").onclick = () => { const v = $("#extUrl").value.trim(); if (v) ext[key] = v; else delete ext[key]; store.set("decorImages", ext); render(); toast("Imagem vinculada ao estilo."); };
    }
    $$("[data-room]").forEach((c) => c.onclick = () => { room = c.dataset.room; $$("[data-room]").forEach((x) => x.classList.toggle("on", x === c)); render(); });
    render();
  });
  function brief(style, room) {
    const s = ApartmentScene.STYLES[style];
    return `Use a imagem de referência como base fixa (perspectiva ilustrativa oficial do Castanheira 333, Layout 1, ${room === "sala" ? "sala e cozinha" : "estar e jantar"}).
PRESERVE: paredes, portas, janelas, piso, teto, proporções, enquadramento e posição da câmera. Não altere elementos estruturais nem dimensões.
ALTERE apenas mobiliário solto, tecidos, objetos decorativos e iluminação decorativa.
Estilo: ${s.label}. Paleta: piso ${s.floor}, paredes ${s.wall}, madeira ${s.wood}, tecidos ${s.fabric}, destaque ${s.accent}.
Resultado: imagem fotorrealista, luz natural suave, sem pessoas, sem textos ou logotipos.
Identificação obrigatória na publicação: "Sugestão ilustrativa de decoração".`;
  }

  /* ======================================================================
     ASSISTENTE DE ESCOLHA
     ====================================================================== */
  const QUESTIONS = [
    { k: "goal", q: "Está comprando para morar ou investir?", o: [["morar", "Para morar", "Minha casa ou da minha família"], ["investir", "Para investir", "Locação ou valorização"], ["ambos", "Os dois", "Morar agora, investir depois"]] },
    { k: "people", q: "Quantas pessoas irão morar no imóvel?", o: [["1", "1 pessoa", ""], ["2", "2 pessoas", ""], ["3", "3 pessoas", ""], ["4", "4 ou mais", ""]] },
    { k: "budget", q: "Qual sua faixa de investimento?", o: [["a", "Ainda não defini", "Quero entender as condições"], ["b", "Prefiro conversar", "Falar diretamente com Milton"], ["c", "Já tenho uma faixa", "Informarei no atendimento"]], note: "Valores e condições não são exibidos aqui: são informados somente pelo corretor, conforme tabela oficial vigente." },
    { k: "balcony", q: "Prefere imóvel com ou sem sacada?", o: [["duas", "Quanto mais, melhor", "Gostaria de duas sacadas"], ["uma", "Com sacada", "Uma sacada já atende"], ["sem", "Sem sacada", "Prefiro mais área interna"], ["ind", "Indiferente", ""]] },
    { k: "focus", q: "Valoriza mais a suíte ou o espaço de convivência?", o: [["suite", "A suíte", "Quarto principal mais confortável"], ["social", "O convívio", "Sala e jantar mais amplos"], ["equil", "Equilíbrio", "Os dois na mesma medida"]] },
    { k: "sun", q: "Tem preferência de sol?", o: [["manha", "Sol da manhã", "Face nascente"], ["tarde", "Sol da tarde", "Face poente"], ["ind", "Indiferente", ""]], note: "Orientação conforme o pavimento tipo do book, sujeita à validação no quadro oficial de vendas." },
    { k: "leisure", q: "Qual a importância das áreas de lazer?", o: [["alta", "Essencial", "Uso no dia a dia"], ["media", "Importante", "Uso eventual"], ["baixa", "Pouca", "Não é decisivo"]] },
    { k: "when", q: "Qual sua previsão de compra?", o: [["ja", "Agora", "Nos próximos 30 dias"], ["3m", "Em até 3 meses", ""], ["6m", "Em até 6 meses", ""], ["pesq", "Pesquisando", "Sem prazo definido"]] },
    { k: "contact", q: "Deseja atendimento personalizado?", o: [["sim", "Sim, quero conversar", "Enviar resumo ao Milton"], ["depois", "Agora não", "Só quero ver as sugestões"]] }
  ];
  App.QUESTIONS = QUESTIONS;

  // Motor de recomendação por REGRAS (sem IA). Preparado para futura troca por modelo.
  App.recommend = (dev, a) => {
    return dev.plans.map((p) => {
      let s = 50; const why = [];
      if (a.balcony === "duas") { if (p.balconies === 2) { s += 22; why.push("É a única planta com duas sacadas: sala e suíte."); } else if (p.balconies === 1) s += 6; else s -= 15; }
      if (a.balcony === "uma") { if (p.balconies >= 1) { s += 12; why.push(p.balconies === 2 ? "Tem sacada na sala e também na suíte." : `Possui sacada (${p.balconyTxt.toLowerCase()}).`); } else s -= 12; }
      if (a.balcony === "sem") { if (p.balconies === 0) { s += 22; why.push("É a planta sem sacada, como você prefere."); } else s -= 6; }
      if (a.focus === "suite") { if (p.suiteArea) { s += 16; why.push(`Suíte com ${App.fmt(p.suiteArea)} m² informada no book.`); } if (p.balconies === 2) { s += 8; why.push("A suíte tem sacada exclusiva."); } }
      if (a.focus === "social") { if (p.living) { s += 18; why.push(`Destaque de ${App.fmt(p.living)} m² de estar e jantar ("mais espaço da sala").`); } if (p.id === "L1") { s += 5; why.push("Sala com sacada própria."); } }
      if (a.focus === "equil") { s += (p.area - 49) * 3; }
      if (a.sun === "manha") { if (p.sun === "nascente") { s += 10; why.push("Posição na face nascente (sol da manhã), conforme o pavimento tipo."); } else if (p.sun === "poente") s -= 6; }
      if (a.sun === "tarde") { if (p.sun === "poente") { s += 10; why.push("Posição na face poente (sol da tarde), conforme o pavimento tipo."); } else if (p.sun === "nascente") s -= 6; }
      if (+a.people >= 3 || a.people === "4") { s += (p.area - 49) * 4; if (p.area === Math.max(...dev.plans.map((x) => x.area))) why.push("É a maior metragem disponível (52,20 m²)."); }
      if (a.goal === "investir") why.push("Todas as plantas têm 2 quartos com suíte; converse com Milton sobre o perfil de locação desejado.");
      if (!why.length) why.push("Atende ao perfil informado: 2 quartos, sendo 1 suíte, e 2 banheiros.");
      return { plan: p, score: Math.max(5, Math.min(99, Math.round(s))), why };
    }).sort((x, y) => y.score - x.score);
  };

  route(/^\/encontrar$/, (view) => {
    const dev = RE.developments[0];
    const ans = {}; let i = 0;
    view.innerHTML = `<section style="padding:calc(var(--topbar) + 50px) 0 80px;background:var(--paper);min-height:100svh"><div class="wrap wizard" id="wz"></div></section>`;
    const wz = $("#wz");
    function step() {
      if (i >= QUESTIONS.length) return result();
      const Q = QUESTIONS[i];
      wz.innerHTML = `<div class="eyebrow">Encontrar meu imóvel · ${i + 1} de ${QUESTIONS.length}</div>
        <div class="wz-progress" style="margin-top:14px"><i style="width:${(i / QUESTIONS.length) * 100}%"></i></div>
        <h1 class="wz-q">${esc(Q.q)}</h1>
        <div class="wz-opts">${Q.o.map(([v, l, s]) => `<button class="wz-opt ${ans[Q.k] === v ? "on" : ""}" data-v="${v}"><b>${esc(l)}</b>${s ? `<span>${esc(s)}</span>` : ""}</button>`).join("")}</div>
        ${Q.note ? `<p class="note" style="margin-top:16px">${esc(Q.note)}</p>` : ""}
        <div class="wz-nav"><button class="btn-line" id="wzBack" ${i ? "" : "disabled style='opacity:.3'"}>Voltar</button><span class="small">Suas respostas não são armazenadas.</span></div>`;
      $$(".wz-opt", wz).forEach((b) => b.onclick = () => { ans[Q.k] = b.dataset.v; b.classList.add("on"); setTimeout(() => { i++; step(); }, 220); });
      $("#wzBack").onclick = () => { if (i) { i--; step(); } };
      if (!App.reduced) gsap.from(wz.children, { opacity: 0, y: 18, duration: 0.6, stagger: 0.05, ease: "expo.out" });
    }
    function label(k) { const Q = QUESTIONS.find((q) => q.k === k); const o = Q.o.find((x) => x[0] === ans[k]); return o ? o[1] : "—"; }
    function result() {
      const rec = App.recommend(dev, ans); const top = rec[0];
      App.track("assistant:done"); App.track("plan:" + top.plan.id);
      const lzTip = ans.leisure === "alta" ? (+ans.people >= 3 ? "Para a família: parquinho, brinquedoteca e piscina infantil." : "Pista de corrida de 220 m, quadra poliesportiva e beach tennis para o dia a dia.") : "";
      const summary = `Olá, Milton! Usei o assistente da sua plataforma.\n\nEmpreendimento: ${dev.name}\nPlanta sugerida: ${top.plan.name} (${top.plan.areaTxt})\nObjetivo: ${label("goal")}\nPessoas: ${label("people")}\nInvestimento: ${label("budget")}\nSacada: ${label("balcony")}\nPrioridade: ${label("focus")}\nSol: ${label("sun")}\nLazer: ${label("leisure")}\nPrevisão de compra: ${label("when")}\n\nGostaria de atendimento personalizado.`;
      wz.innerHTML = `<div class="eyebrow">Sugestões para você</div>
        <h1 class="h2" style="margin:12px 0 6px">${esc(top.plan.name)} parece a melhor escolha.</h1>
        <p class="lead">Com base nas suas respostas e nas características confirmadas das quatro plantas do ${esc(dev.name)}.</p>
        ${rec.slice(0, 3).map((r, k) => `<div class="result-card reveal" style="${k ? "opacity:.92" : ""}">
          <div class="rc-img"><img src="${r.plan.img}" alt="${esc(r.plan.name)}"></div>
          <div class="rc-body"><span class="score">${k === 0 ? "Melhor compatibilidade" : k + 1 + "ª opção"} · ${r.score}%</span><h3>${esc(r.plan.name)} · ${esc(r.plan.areaTxt)}</h3>
          <ul class="why">${r.why.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
          <div class="row"><a class="btn-line sm" href="#/e/${dev.id}/plantas?p=${r.plan.id}">Ver planta</a>${r.plan.id === "L1" ? `<a class="btn-line sm" href="#/e/${dev.id}/apartamento-3d">Ver em 3D</a>` : ""}</div></div></div>`).join("")}
        ${lzTip ? `<p class="lead" style="margin-top:20px">${esc(lzTip)}</p>` : ""}
        <div class="method">Como funciona: as sugestões são calculadas por <b>regras de compatibilidade</b> entre suas respostas e as características oficiais das plantas (metragem, sacadas, suíte, estar/jantar e orientação). Não há inteligência artificial nesta versão, e nenhum preço ou disponibilidade é considerado.</div>
        <div class="panel" style="margin-top:22px">
          <h3>Enviar resumo ao Milton</h3>
          <textarea id="sum" style="width:100%;min-height:190px;border:1px solid var(--line);border-radius:10px;padding:12px;font-size:14px">${esc(summary)}</textarea>
          <label class="check"><input type="checkbox" id="ok"> Autorizo o envio deste resumo ao corretor pelo WhatsApp para atendimento.</label>
          <div class="row"><button class="btn-gold btn-arrow" id="send">Enviar pelo WhatsApp</button><button class="btn-line" id="cp">Copiar</button><button class="btn-line" id="again">Refazer</button></div>
          ${App.waLink("x") ? "" : `<p class="note" style="margin-top:12px">WhatsApp do corretor em configuração — o envio será habilitado após o cadastro do número.</p>`}
        </div>`;
      App.reveal(wz);
      $("#send").onclick = () => { if (!$("#ok").checked) return toast("Marque a autorização para enviar."); const l = App.waLink($("#sum").value); if (!l) return toast("WhatsApp do corretor ainda não configurado. Use “Copiar”."); window.open(l, "_blank", "noopener"); };
      $("#cp").onclick = () => App.copy($("#sum").value);
      $("#again").onclick = () => { i = 0; for (const k in ans) delete ans[k]; step(); };
    }
    step();
  });
})();
