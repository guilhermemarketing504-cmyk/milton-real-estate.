/* =========================================================================
   ÁREA DO CORRETOR — DEMONSTRAÇÃO
   Todos os contatos são FICTÍCIOS. Não há autenticação real nesta versão,
   portanto nenhum dado real de cliente deve ser cadastrado aqui.
   Geradores de texto funcionam por MODELOS (templates), sem IA.
   ========================================================================= */
(function () {
  const { $, $$, esc, route, store, toast } = App;
  const D = RE_DEMO;
  const contacts = () => store.get("demoContacts", null) || JSON.parse(JSON.stringify(D.contacts));
  const saveContacts = (c) => store.set("demoContacts", c);
  const dev0 = () => RE.developments[0];
  const pn = (id) => { const p = App.plan(dev0(), id); return p ? `${p.name} · ${p.areaTxt}` : "—"; };

  const NAV = [
    ["painel", "Painel"], ["oportunidades", "Central de oportunidades"], ["contatos", "Contatos"],
    ["assistente", "Assistente comercial"], ["apresentacoes", "Gerador de apresentações"], ["biblioteca", "Biblioteca de materiais"], ["config", "Configurações"]
  ];

  function shell(view, sec, title, inner, actions = "") {
    view.innerHTML = `<div class="admin">
      <aside class="admin-side">
        <div class="who"><img src="${RE.broker.photos.hero}" alt=""><div><b>${esc(RE.broker.name)}</b><span>${esc(RE.broker.creci)}</span></div></div>
        <div class="grp">Área do corretor</div>
        ${NAV.map(([k, l]) => `<a href="#/corretor/${k}" class="${k === sec ? "on" : ""}">${l}</a>`).join("")}
        <div class="grp">Plataforma</div><a href="#/">Ver site público</a><a href="#" id="logout">Sair da demonstração</a>
      </aside>
      <section class="admin-main">
        <div class="demo-banner"><span class="tag demo">Demonstração</span> Dados fictícios. Na versão contratada: login seguro, banco de dados protegido e LGPD.</div>
        <div class="admin-head"><h1>${title}</h1><div class="row">${actions}</div></div>
        ${inner}
      </section></div>`;
    $("#logout").onclick = (e) => { e.preventDefault(); store.set("demoSession", false); location.hash = "#/corretor"; };
  }

  route(/^\/corretor(?:\/(\w+))?$/, (view, m) => {
    if (!store.get("demoSession", false)) return gate(view);
    const sec = m[1] || "painel";
    ({ painel, oportunidades, contatos: lista, assistente, apresentacoes, biblioteca, config }[sec] || painel)(view);
  });

  function gate(view) {
    view.innerHTML = `<section class="gate"><div class="gate-box">${App.mono}
      <div class="eyebrow">Área do corretor</div>
      <h1 class="h2" style="margin:14px 0">Ferramentas de trabalho de Milton</h1>
      <p class="lead" style="margin:0 auto">Painel de oportunidades, funil comercial, assistente de textos, gerador de apresentações e biblioteca de materiais.</p>
      <div class="demo-banner" style="margin:24px 0;text-align:left"><span class="tag demo">Demonstração</span> Sem autenticação nesta versão — use apenas os dados fictícios. O acesso protegido será implantado na versão contratada.</div>
      <button class="btn-gold btn-arrow" id="enter">Entrar na demonstração</button></div></section>`;
    $("#enter").onclick = () => { store.set("demoSession", true); App.render(); };
  }

  /* ---------------- PAINEL ---------------- */
  function painel(view) {
    const c = contacts(); const by = (s) => c.filter((x) => x.stage === s).length;
    const tr = store.get("track", {});
    const planCounts = { L1: 14, L2: 11, L3: 7, L4: 5 }; // base fictícia
    Object.keys(planCounts).forEach((k) => (planCounts[k] += tr["plan:" + k] || 0));
    const maxP = Math.max(...Object.values(planCounts));
    const maxS = Math.max(...D.stages.map((_, i) => by(i)), 1);
    shell(view, "painel", "Painel", `
      <div class="kpis">
        ${kpi("Novos interessados", by(0), "+2 esta semana")}${kpi("Em atendimento", by(1) + by(2) + by(3), "")}${kpi("Visitas agendadas", by(4), "")}${kpi("Propostas em negociação", by(5) + by(6), "")}${kpi("Vendas concluídas", by(7), "")}
      </div>
      <div class="agrid">
        <div class="panel funnel"><h3>Funil comercial</h3>${D.stages.map((s, i) => `<div class="f-row"><span>${i + 1}. ${s}</span><div class="f-bar"><i style="width:${Math.max(6, (by(i) / maxS) * 100)}%"></i></div><b>${by(i)}</b></div>`).join("")}</div>
        <div class="panel"><h3>Precisam de acompanhamento</h3><ul class="todo">${c.filter((x) => x.stage < 7).slice(0, 6).map((x) => `<li><div><b>${esc(x.name)}</b><br><span>${esc(D.stages[x.stage])} · ${esc(pn(x.plan))}</span></div><span>${esc(x.next)}</span></li>`).join("")}</ul></div>
      </div>
      <div class="agrid">
        <div class="panel hbars"><h3>Plantas mais selecionadas</h3>${Object.entries(planCounts).map(([k, v]) => `<div class="hb"><span>${pn(k).split(" · ")[0]}</span><div class="t"><i style="width:${(v / maxP) * 100}%"></i></div><b>${v}</b></div>`).join("")}<p class="gen-label">Base fictícia + seleções feitas neste navegador durante a demonstração.</p></div>
        <div class="panel hbars"><h3>Empreendimentos mais procurados</h3><div class="hb"><span>Castanheira 333</span><div class="t"><i style="width:100%"></i></div><b>${c.length}</b></div><div class="hb"><span style="opacity:.5">Futuro cadastro</span><div class="t"><i style="width:0"></i></div><b>—</b></div>
          <p class="gen-label">Interações do assistente nesta demonstração: ${tr["assistant:done"] || 0}</p></div>
      </div>`, `<a class="btn sm" href="#/corretor/oportunidades">Abrir funil</a>`);
  }
  const kpi = (l, v, s) => `<div class="kpi"><span>${l}</span><b>${v}</b><small>${s}</small></div>`;

  /* ---------------- OPORTUNIDADES (kanban) ---------------- */
  function oportunidades(view) {
    const c = contacts();
    shell(view, "oportunidades", "Central de oportunidades", `<div class="kanban" id="kb">${D.stages.map((s, i) => `
      <div class="kcol" data-s="${i}"><h4>${i + 1}. ${s}<span>${c.filter((x) => x.stage === i).length}</span></h4>
      ${c.filter((x) => x.stage === i).map((x) => `<div class="kcard" draggable="true" data-id="${x.id}"><b>${esc(x.name)}</b><span>${esc(pn(x.plan))}</span><span>Próximo: ${esc(x.next)}</span><div class="kc-move">${i > 0 ? `<button data-mv="-1" aria-label="Voltar etapa">←</button>` : ""}${i < 7 ? `<button data-mv="1" aria-label="Avançar etapa">Avançar →</button>` : ""}</div></div>`).join("")}</div>`).join("")}</div>
      <p class="note" style="margin-top:10px">Arraste os cartões entre as etapas (ou use os botões no celular). Alterações ficam apenas neste navegador.</p>`,
      `<button class="btn-line sm" id="reset">Restaurar dados fictícios</button><button class="btn sm" id="newC">Novo contato fictício</button>`);
    let drag = null;
    $$(".kcard").forEach((k) => {
      k.addEventListener("dragstart", () => (drag = +k.dataset.id));
      k.addEventListener("click", (e) => { if (e.target.dataset.mv) return; detail(+k.dataset.id, () => oportunidades(view)); });
      $$("[data-mv]", k).forEach((b) => b.onclick = () => move(+k.dataset.id, +b.dataset.mv));
    });
    $$(".kcol").forEach((col) => {
      col.addEventListener("dragover", (e) => { e.preventDefault(); col.classList.add("drop"); });
      col.addEventListener("dragleave", () => col.classList.remove("drop"));
      col.addEventListener("drop", () => { col.classList.remove("drop"); if (drag == null) return; const cs = contacts(); const x = cs.find((y) => y.id === drag); const ns = +col.dataset.s; if (x.stage !== ns) { x.stage = ns; x.history.push(`Movido para “${D.stages[ns]}” (demonstração)`); saveContacts(cs); oportunidades(view); } });
    });
    function move(id, dlt) { const cs = contacts(); const x = cs.find((y) => y.id === id); x.stage = Math.max(0, Math.min(7, x.stage + dlt)); x.history.push(`Movido para “${D.stages[x.stage]}” (demonstração)`); saveContacts(cs); oportunidades(view); }
    $("#reset").onclick = () => { store.set("demoContacts", null); oportunidades(view); toast("Dados fictícios restaurados."); };
    $("#newC").onclick = () => newContact(() => oportunidades(view));
  }
  function newContact(done) {
    const m = App.modal(`<div class="eyebrow">Novo contato · fictício</div><h3 class="h3" style="margin:8px 0 16px">Cadastrar contato de demonstração</h3>
      <div class="demo-banner">Não insira dados reais nesta demonstração.</div>
      <div class="field"><label>Nome</label><input id="nN" value="Cliente Exemplo"></div>
      <div class="field"><label>Planta favorita</label><select id="nP">${dev0().plans.map((p) => `<option value="${p.id}">${p.name} · ${p.areaTxt}</option>`).join("")}</select></div>
      <div class="field"><label>Preferências</label><input id="nPr" value="Morar · 2 pessoas"></div>
      <button class="btn" id="nS">Adicionar</button>`);
    $("#nS", m.el).onclick = () => { const cs = contacts(); const id = Math.max(...cs.map((x) => x.id)) + 1; cs.push({ id, name: $("#nN", m.el).value + " (fictício)", phone: "(00) 00000-0000", dev: "castanheira-333", plan: $("#nP", m.el).value, budget: "A definir", stage: 0, prefs: $("#nPr", m.el).value, next: "Hoje · primeiro contato", history: ["Cadastro de demonstração"] }); saveContacts(cs); m.close(); done(); };
  }
  function detail(id, done) {
    const cs = contacts(); const x = cs.find((y) => y.id === id);
    const m = App.modal(`<div class="eyebrow">Contato · fictício</div><h3 class="h3" style="margin:8px 0 4px">${esc(x.name)}</h3><p class="small">${esc(x.phone)}</p>
      <dl class="kv"><dt>Empreendimento</dt><dd>${esc(dev0().name)}</dd><dt>Planta favorita</dt><dd>${esc(pn(x.plan))}</dd><dt>Faixa de investimento</dt><dd>${esc(x.budget)}</dd><dt>Preferências</dt><dd>${esc(x.prefs)}</dd><dt>Etapa</dt><dd>${esc(D.stages[x.stage])}</dd><dt>Próximo acompanhamento</dt><dd>${esc(x.next)}</dd></dl>
      <div class="field"><label>Observações</label><textarea id="obs">${esc(x.obs || "")}</textarea></div>
      <div class="small" style="margin:6px 0">Histórico</div><ul class="todo">${x.history.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="row" style="margin-top:16px"><button class="btn sm" id="sv">Salvar observações</button><a class="btn-line sm" href="#/corretor/apresentacoes?c=${x.id}">Gerar apresentação</a><a class="btn-line sm" href="#/corretor/assistente?c=${x.id}">Gerar mensagem</a></div>`);
    $("#sv", m.el).onclick = () => { x.obs = $("#obs", m.el).value; x.history.push("Observação atualizada (demonstração)"); saveContacts(cs); m.close(); done && done(); toast("Salvo neste navegador."); };
  }

  /* ---------------- CONTATOS (lista) ---------------- */
  function lista(view) {
    const c = contacts();
    shell(view, "contatos", "Contatos", `<div class="panel" style="overflow-x:auto"><table class="table"><thead><tr><th>Nome</th><th>Telefone</th><th>Planta favorita</th><th>Etapa</th><th>Preferências</th><th>Próximo</th></tr></thead><tbody>
      ${c.map((x) => `<tr data-id="${x.id}"><td><b>${esc(x.name)}</b></td><td>${esc(x.phone)}</td><td>${esc(pn(x.plan))}</td><td>${esc(D.stages[x.stage])}</td><td>${esc(x.prefs)}</td><td>${esc(x.next)}</td></tr>`).join("")}</tbody></table></div>`,
      `<button class="btn sm" id="newC">Novo contato fictício</button>`);
    $$("tr[data-id]").forEach((r) => r.onclick = () => detail(+r.dataset.id, () => lista(view)));
    $("#newC").onclick = () => newContact(() => lista(view));
  }

  /* ---------------- ASSISTENTE COMERCIAL (modelos de texto) ---------------- */
  const GEN = {
    mensagem: { l: "Mensagem comercial", f: (x) => `Olá, ${x.first}! Tudo bem? Aqui é o Milton Oliveira Júnior, consultor imobiliário (CRECI 6627).\n\nSeparei para você o ${x.dev.name}, da ${x.dev.builder}, na ${x.dev.address}. ${x.plan ? `A planta que mais combina com o que você me contou é o ${x.plan.name}, com ${x.plan.areaTxt}: 2 quartos, sendo 1 suíte${x.plan.balconies ? `, e ${x.plan.balconyTxt.toLowerCase()}` : ""}.` : ""}\n\nO condomínio tem lazer completo, com piscina, pista de corrida de 220 m, quadra poliesportiva e beach tennis.\n\nPosso te enviar uma apresentação personalizada e verificar a disponibilidade de unidades?` },
    diferenciais: { l: "Resumo de diferenciais", f: (x) => `${x.dev.name} · ${x.dev.status}\n${x.dev.builder}\n${x.dev.address}\n\n` + x.dev.highlights.map((h) => "• " + h).join("\n") + `\n\nPlantas: ` + x.dev.plans.map((p) => `${p.name} (${p.areaTxt})`).join(" · ") },
    argumentos: { l: "Argumentos de venda", f: (x) => `Argumentos baseados no material oficial:\n\n1. Escolha: 4 plantas de 2 quartos com suíte (49,41 m² a 52,20 m²) — dá para adequar ao perfil do cliente.\n2. Layout 1 é a única opção com duas sacadas (sala e suíte).\n3. Layout 2 destaca 12,84 m² de estar e jantar — para quem prioriza convívio.\n4. Layout 3 informa suíte de 9,76 m².\n5. Layout 4 é a opção sem sacada.\n6. Lazer para todos os perfis: crianças (parquinho, brinquedoteca, piscina infantil), esporte (pista 220 m, quadra, beach tennis) e social (2 salões, gourmet, churrasqueira).\n7. Edifício garagem com vagas cobertas.\n8. Localização perto do Shopping Castanheira.\n\nAtenção: preço, disponibilidade e condições somente conforme tabela oficial vigente.` },
    faq: { l: "Respostas para dúvidas frequentes", f: (x) => `Quantos quartos?\n2 quartos, sendo 1 suíte, em todas as plantas.\n\nQual a metragem?\nDe 49,41 m² a 52,20 m² (4 opções de planta).\n\nTem sacada?\nLayout 1: duas sacadas. Layouts 2 e 3: uma sacada. Layout 4: sem sacada.\n\nQuantos apartamentos por andar?\n7 apartamentos por pavimento.\n\nQual o lazer?\nPiscina, piscina infantil, churrasqueira, espaços gourmet, 2 salões de festas, parquinho, brinquedoteca, pista de corrida de 220 m, quadra poliesportiva, beach tennis e conveniência.\n\nQual o valor e as condições?\nConsulte o corretor: informações conforme tabela oficial vigente.\n\nQual a fase?\n${x.dev.status}.` },
    acompanhamento: { l: "Sugestões de acompanhamento", f: (x) => `Cliente: ${x.c ? x.c.name : "—"} · Etapa: ${x.c ? D.stages[x.c.stage] : "—"}\n\n` + ({ 0: "• Fazer o primeiro contato em até 24 h.\n• Enviar o link do assistente “Encontrar meu imóvel”.", 1: "• Entender objetivo (morar/investir) e composição familiar.\n• Enviar comparativo das plantas.", 2: "• Enviar apresentação personalizada com a planta favorita.\n• Propor apresentação presencial com maquete 3D.", 3: "• Agendar visita/atendimento presencial.\n• Mostrar a evolução ilustrativa e o lazer imersivo.", 4: "• Pós-visita: enviar resumo e esclarecer dúvidas em até 24 h.", 5: "• Acompanhar retorno da proposta.\n• Reforçar diferenciais da planta escolhida.", 6: "• Alinhar condições conforme tabela oficial.\n• Manter cadência de contato a cada 48 h.", 7: "• Pós-venda: agradecer e pedir indicação." }[x.c ? x.c.stage : 0]) },
    redes: { l: "Texto para redes sociais", f: (x) => `Uma nova perspectiva de morar. ✨\n\n${x.dev.name} — ${x.dev.status}\n📍 ${x.dev.address}\n\n🏠 2 quartos, sendo 1 suíte\n📐 4 opções de planta: 49,41 m² a 52,20 m²\n🏃 Pista de corrida de 220 m\n🎾 Quadra de beach tennis e poliesportiva\n🏊 Piscina e lazer completo\n\nAtendimento: Milton Oliveira Júnior · CRECI 6627\nFale comigo para conhecer as plantas e a disponibilidade.\n\n#Castanheira #Belém #ImóveisBelém #Lançamento` },
    roteiro: { l: "Roteiro de vídeo (30 s)", f: (x) => `ROTEIRO · ${x.dev.name} · 30 s\n\n0–4 s · Abertura: perspectiva das torres. Texto: “Uma nova perspectiva de morar.”\n4–9 s · Localização: mapa do book. Fala: “No Castanheira, perto do Shopping Castanheira.”\n9–16 s · Lazer: piscina, pista de 220 m, quadras. Fala: “Lazer completo dentro do condomínio.”\n16–23 s · Apartamento: maquete 3D do Layout 1. Fala: “2 quartos, sendo 1 suíte, em 4 opções de planta.”\n23–30 s · Assinatura: Milton Oliveira Júnior, CRECI 6627. Fala: “Fale comigo e receba uma apresentação personalizada.”\n\nObs.: usar somente perspectivas oficiais, sinalizadas como ilustrativas.` }
  };
  function assistente(view) {
    const q = new URLSearchParams(location.hash.split("?")[1] || "");
    const cs = contacts(); let cid = +(q.get("c") || cs[0].id); let kind = "mensagem";
    shell(view, "assistente", "Assistente comercial", `
      <div class="gen">
        <div class="panel">
          <div class="field"><label>Tipo de conteúdo</label><select id="gK">${Object.entries(GEN).map(([k, v]) => `<option value="${k}">${v.l}</option>`).join("")}</select></div>
          <div class="field"><label>Cliente (fictício)</label><select id="gC">${cs.map((c) => `<option value="${c.id}" ${c.id === cid ? "selected" : ""}>${esc(c.name)} · ${esc(pn(c.plan))}</option>`).join("")}</select></div>
          <div class="field"><label>Empreendimento</label><select><option>${esc(dev0().name)}</option></select></div>
          <p class="note">Gerado por <b>modelos de texto</b> preenchidos com as informações cadastradas — não é inteligência artificial. A arquitetura está pronta para integrar um modelo de IA na versão contratada.</p>
        </div>
        <div class="panel"><div class="row" style="justify-content:space-between"><h3 style="margin:0" id="gT"></h3><button class="btn-line sm" id="gCopy">Copiar</button></div><div class="gen-out" id="gOut" contenteditable="true" style="margin-top:12px"></div><p class="gen-label">Você pode editar o texto antes de copiar.</p></div>
      </div>`);
    function run() { const c = cs.find((x) => x.id === cid); const d = dev0(); const x = { dev: d, c, plan: c ? App.plan(d, c.plan) : null, first: c ? c.name.split(" ")[0] : "tudo bem" }; $("#gT").textContent = GEN[kind].l; $("#gOut").textContent = GEN[kind].f(x); }
    $("#gK").onchange = (e) => { kind = e.target.value; run(); };
    $("#gC").onchange = (e) => { cid = +e.target.value; run(); };
    $("#gCopy").onclick = () => App.copy($("#gOut").innerText);
    run();
  }

  /* ---------------- GERADOR DE APRESENTAÇÕES ---------------- */
  function apresentacoes(view) {
    const q = new URLSearchParams(location.hash.split("?")[1] || "");
    const cs = contacts(); const d = dev0();
    const imgs = [["towers", "Torres"], ["location", "Localização"], ["living", "Sala e cozinha"], ["model3d", "Maquete 3D oficial"]];
    const lz = d.leisure.filter((x) => x.img);
    shell(view, "apresentacoes", "Gerador de apresentações", `
      <div class="gen">
        <div class="panel">
          <div class="field"><label>Cliente (fictício)</label><select id="pC">${cs.map((c) => `<option value="${c.id}" ${String(c.id) === q.get("c") ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Empreendimento</label><select id="pD"><option value="${d.id}">${esc(d.name)}</option></select></div>
          <label class="small">Plantas</label><div class="checks" id="pP">${d.plans.map((p) => `<label><input type="checkbox" value="${p.id}" checked> ${p.name}</label>`).join("")}</div>
          <label class="small">Diferenciais</label><div class="checks" id="pH">${d.highlights.map((h, i) => `<label><input type="checkbox" value="${i}" ${i < 6 ? "checked" : ""}> ${esc(h)}</label>`).join("")}</div>
          <label class="small">Imagens</label><div class="checks" id="pI">${imgs.map(([k, l]) => `<label><input type="checkbox" value="${k}" checked> ${l}</label>`).join("")}${lz.map((x, i) => `<label><input type="checkbox" value="lz${i}" ${i < 4 ? "checked" : ""}> ${esc(x.name)}</label>`).join("")}</div>
          <label class="check"><input type="checkbox" id="pV" checked> Incluir vídeo de 15 s</label>
          <label class="check"><input type="checkbox" id="p3" checked> Incluir acesso à maquete 3D</label>
          <label class="check"><input type="checkbox" id="pK" checked> Incluir bloco “Informações comerciais sob consulta”</label>
          <button class="btn-gold btn-arrow" id="gen" style="margin-top:8px">Gerar apresentação</button>
        </div>
        <div class="panel"><h3>Como funciona</h3><p class="small">A apresentação é montada localmente, em formato navegável (setas do teclado ou toque). Inclui sempre a assinatura de Milton Oliveira Júnior · Consultoria Imobiliária · CRECI 6627.</p>
          <ul class="why"><li>Abrir agora: funciona offline, neste computador.</li><li>Exportar PDF: use “Imprimir › Salvar como PDF” na apresentação (versão básica).</li><li>Compartilhar por link: será habilitado quando a plataforma estiver hospedada.</li></ul>
          <img src="${d.images.towers}" alt="" style="border-radius:10px;margin-top:10px"></div>
      </div>`);
    $("#gen").onclick = () => {
      const cfg = {
        c: +$("#pC").value, d: d.id,
        p: $$("#pP input:checked").map((i) => i.value), h: $$("#pH input:checked").map((i) => +i.value),
        i: $$("#pI input:checked").map((i) => i.value), v: $("#pV").checked ? 1 : 0, m: $("#p3").checked ? 1 : 0, k: $("#pK").checked ? 1 : 0
      };
      location.hash = "#/apresentacao?cfg=" + encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(cfg)))));
    };
  }

  route(/^\/apresentacao$/, (view, m, q) => {
    let cfg; try { cfg = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(q.get("cfg") || ""))))); } catch (e) { return (location.hash = "#/corretor/apresentacoes"); }
    const d = App.dev(cfg.d); const c = contacts().find((x) => x.id === cfg.c);
    const lz = d.leisure.filter((x) => x.img);
    const sign = `<div class="slide-sign">${App.mono}<span>Milton Oliveira Júnior · Consultoria Imobiliária · CRECI 6627</span></div>`;
    const slides = [];
    slides.push(`<section class="slide"><img class="bgimg" src="${d.images.towersVertical}" alt="" style="object-position:50% 30%"><div class="sl-in"><div class="eyebrow">Apresentação personalizada${c ? " para " + esc(c.name) : ""}</div><h1 class="h1" style="margin:20px 0">${esc(d.name)}</h1><p class="lead" style="color:rgba(245,241,233,.8)">${esc(d.builder)} · ${esc(d.address)}</p><span class="tag c333" style="margin-top:20px">${esc(d.status)}</span></div>${sign}</section>`);
    if (cfg.i.includes("location")) slides.push(`<section class="slide"><img class="bgimg" src="${d.images.location}" alt="" style="opacity:.75"><div class="sl-in"><div class="eyebrow">Localização</div><h2 class="h2" style="margin-top:14px">${esc(d.headline)}</h2><p class="lead" style="color:#fff;margin-top:10px">${esc(d.address)}</p></div>${sign}</section>`);
    slides.push(`<section class="slide cream"><div class="sl-in"><div class="eyebrow">Diferenciais</div><h2 class="h2" style="margin:14px 0 24px">Por que o ${esc(d.short)}</h2><ul class="why" style="columns:2;font-size:18px">${cfg.h.map((i) => `<li style="font-size:18px">${esc(d.highlights[i])}</li>`).join("")}</ul></div>${sign}</section>`);
    cfg.p.forEach((pid) => { const p = App.plan(d, pid); slides.push(`<section class="slide cream"><div class="sl-in grid2"><img src="${p.img}" alt="" style="border-radius:12px;background:#fff"><div><div class="eyebrow">${c && c.plan === pid ? "Planta favorita do cliente" : "Planta"}</div><h2 class="h2" style="margin:12px 0;color:var(--c333)">${esc(p.name)} · ${esc(p.areaTxt)}</h2><dl class="kv"><dt>Quartos</dt><dd>2, sendo 1 suíte</dd><dt>Banheiros</dt><dd>${p.baths}</dd><dt>Sacadas</dt><dd>${esc(p.balconyTxt)}</dd>${p.extra.map((e) => `<dt>Destaque</dt><dd>${esc(e)}</dd>`).join("")}<dt>Finais</dt><dd>${p.finals.join(", ")}</dd></dl><p class="note">Planta ilustrativa.</p></div></div>${sign}</section>`); });
    cfg.i.filter((x) => x.startsWith("lz")).forEach((k) => { const x = lz[+k.slice(2)]; slides.push(`<section class="slide"><img class="bgimg" src="${x.img}" alt="" style="opacity:.85"><div class="sl-in" style="align-self:end"><div class="eyebrow">Lazer</div><h2 class="h2" style="margin-top:10px">${esc(x.name)}</h2><p class="lead" style="color:#fff">${esc(x.desc)}</p><p class="small" style="color:rgba(255,255,255,.7);margin-top:8px">Perspectiva ilustrativa</p></div>${sign}</section>`); });
    if (cfg.i.includes("living")) slides.push(`<section class="slide"><img class="bgimg" src="${d.images.living}" alt="" style="opacity:.85"><div class="sl-in" style="align-self:end"><div class="eyebrow">Interior</div><h2 class="h2" style="margin-top:10px">Sala e cozinha · Layout 1</h2><p class="small" style="color:rgba(255,255,255,.7)">Perspectiva ilustrativa. Mobiliário e decoração sugeridos.</p></div>${sign}</section>`);
    if (cfg.m) slides.push(`<section class="slide cream"><div class="sl-in grid2"><img src="${d.images.model3d}" alt="" style="border-radius:12px"><div><div class="eyebrow">Experiência 3D</div><h2 class="h2" style="margin:12px 0">Explore em 3D</h2><p class="lead">Maquete conceitual interativa do apartamento e das torres.</p><div class="row" style="margin-top:20px"><a class="btn" href="#/e/${d.id}/apartamento-3d">Apartamento 3D</a><a class="btn-line" href="#/e/${d.id}/maquete">Torres</a></div></div></div>${sign}</section>`);
    if (cfg.v) slides.push(`<section class="slide"><div class="sl-in"><div class="eyebrow">Vídeo</div><h2 class="h2" style="margin:12px 0 20px">Uma nova perspectiva de morar.</h2><div class="video-wrap" style="max-width:900px"><video controls playsinline preload="metadata" src="${d.video.horizontal}" poster="${d.video.poster}"></video></div></div>${sign}</section>`);
    if (cfg.k) slides.push(`<section class="slide"><div class="sl-in"><div class="eyebrow">Informações comerciais</div><h2 class="h2" style="margin:14px 0">Valores, disponibilidade e condições</h2><p class="lead" style="color:rgba(245,241,233,.8)">Consulte Milton para receber as informações conforme a tabela oficial vigente.</p><div class="row" style="margin-top:26px"><button class="btn-gold" data-cta="condicoes" data-dev="${d.id}">Solicitar condições</button><button class="btn-ghost" data-cta="disponibilidade" data-dev="${d.id}">Consultar disponibilidade</button></div></div>${sign}</section>`);
    slides.push(`<section class="slide"><div class="sl-in" style="text-align:center">${App.mono.replace('class="mono"', 'class="mono" style="width:54px;height:68px;margin:0 auto 24px"')}<h2 class="h2">Milton Oliveira Júnior</h2><p class="eyebrow" style="margin-top:14px">Consultoria Imobiliária · CRECI 6627</p><button class="btn-gold" data-cta="falar" style="margin-top:30px">Falar com Milton</button></div></section>`);
    view.innerHTML = `<div class="deck" id="deck">${slides.join("")}</div>
      <div class="present-bar" style="position:fixed"><button id="dPrev" aria-label="Anterior">‹</button><div class="pb-chapters"><button class="on" id="dCount">1 / ${slides.length}</button></div><button id="dNext" aria-label="Próximo">›</button><button class="pb-exit" id="dPdf">PDF</button><button class="pb-exit" id="dShare">Link</button><a class="pb-exit" href="#/corretor/apresentacoes" style="display:grid;place-items:center;text-decoration:none;height:40px">Fechar</a></div>`;
    const S = $$(".slide"); let k = 0;
    const go = (n) => { k = Math.max(0, Math.min(S.length - 1, n)); S[k].scrollIntoView({ behavior: App.reduced ? "auto" : "smooth" }); $("#dCount").textContent = `${k + 1} / ${S.length}`; };
    $("#dPrev").onclick = () => go(k - 1); $("#dNext").onclick = () => go(k + 1);
    $("#dPdf").onclick = () => window.print();
    $("#dShare").onclick = () => App.share(d.name, location.hash);
    const onKey = (e) => { if (e.key === "ArrowRight" || e.key === "PageDown") go(k + 1); if (e.key === "ArrowLeft" || e.key === "PageUp") go(k - 1); };
    document.addEventListener("keydown", onKey); App.onCleanup(() => document.removeEventListener("keydown", onKey));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { k = S.indexOf(e.target); $("#dCount").textContent = `${k + 1} / ${S.length}`; } }), { threshold: 0.6 });
    S.forEach((s) => io.observe(s)); App.onCleanup(() => io.disconnect());
  });

  /* ---------------- BIBLIOTECA ---------------- */
  function biblioteca(view) {
    const d = dev0();
    const items = [
      ...["capa", "torres-entardecer", "torres-vertical", "localizacao", "implantacao", "pavimento-tipo", "maquete-layout-1", "sala-cozinha"].map((n) => [`assets/img/castanheira/${n}.jpg`, n.replace(/-/g, " "), "Imagem oficial (book)"]),
      ...d.plans.map((p) => [p.img, p.name + " · " + p.areaTxt, "Planta oficial"]),
      ...d.leisure.filter((x) => x.img).map((x) => [x.img, x.name, "Perspectiva oficial"]),
      ["materiais/pecas/peca-1-fachada.png", "Peça 1 · Fachada", "Peça comercial 1080×1350"], ["materiais/pecas/peca-2-estilo-de-vida.png", "Peça 2 · Estilo de vida", "Peça comercial 1080×1350"], ["materiais/pecas/peca-3-produto.png", "Peça 3 · Produto", "Peça comercial 1080×1350"]
    ];
    shell(view, "biblioteca", "Biblioteca de materiais", `
      <div class="panel" style="margin-bottom:14px"><h3>Vídeos</h3><div class="row"><a class="btn-line sm" href="${d.video.horizontal}" download>MP4 horizontal 1920×1080</a><a class="btn-line sm" href="${d.video.vertical}" download>MP4 vertical 1080×1920</a></div></div>
      <div class="lib">${items.map(([src, t, k]) => `<a href="${src}" target="_blank" rel="noopener"><img src="${src.startsWith("materiais") ? src : src.replace("castanheira/", "castanheira/thumbs/")}" alt="" loading="lazy" onerror="this.style.display='none'"><span><b>${esc(t)}</b><br><span class="small">${esc(k)}</span></span></a>`).join("")}</div>`);
  }

  /* ---------------- CONFIGURAÇÕES ---------------- */
  function config(view) {
    const w = App.whats() || "";
    shell(view, "config", "Configurações", `
      <div class="agrid" style="margin-top:0">
        <div class="panel"><h3>WhatsApp do corretor</h3>
          <p class="small" style="margin-bottom:14px">Enquanto não for informado, os botões de contato exibem “configuração pendente” e não direcionam a nenhum número.</p>
          <div class="field"><label for="wa">Número com DDD</label><input id="wa" inputmode="tel" placeholder="(91) 9 0000-0000" value="${esc(w)}"></div>
          <div class="row"><button class="btn sm" id="saveWa">Salvar</button>${w ? `<button class="btn-line sm" id="clrWa">Remover</button>` : ""}</div>
          <p class="note" style="margin-top:12px">Salvo apenas neste navegador. Na versão hospedada, ficará no painel protegido.</p></div>
        <div class="panel"><h3>Retratos profissionais</h3>
          ${RE.broker.portraits.map((p) => `<div class="row" style="justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line)"><span>${esc(p.label)}</span><span class="tag demo">Aguardando produção</span></div>`).join("")}
          <p class="note" style="margin-top:12px">Para substituir: salve os arquivos em assets/img/milton/ e atualize “photos” em assets/js/data.js.</p></div>
      </div>
      <div class="panel" style="margin-top:14px"><h3>Identidade visual (proposta)</h3><div class="row" style="gap:18px">${[["#17242D", "Azul petróleo"], ["#C6AD82", "Dourado discreto"], ["#F5F1E9", "Off-white"], ["#242424", "Grafite"]].map(([c, n]) => `<div style="text-align:center"><div style="width:74px;height:74px;border-radius:12px;background:${c};border:1px solid var(--line)"></div><div class="small" style="margin-top:6px">${n}<br>${c}</div></div>`).join("")}<img src="assets/img/brand/monograma.svg" alt="Monograma" style="width:74px;margin-left:10px"></div></div>`);
    $("#saveWa").onclick = () => { const v = $("#wa").value.replace(/\D/g, ""); if (v.length < 10) return toast("Informe DDD + número."); store.set("whatsapp", v); toast("WhatsApp salvo."); config(view); };
    $("#clrWa") && ($("#clrWa").onclick = () => { store.set("whatsapp", null); config(view); });
  }
})();
