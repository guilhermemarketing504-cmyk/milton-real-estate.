/* =========================================================================
   MAQUETE CONCEITUAL — APARTAMENTO LAYOUT 1 (52,20 m²) · Castanheira 333
   Modelada a partir da distribuição da planta ilustrativa (book, pág. 18)
   e da perspectiva 3D (pág. 22). As coordenadas abaixo estão em pixels da
   imagem da planta e são convertidas proporcionalmente para metros
   aproximados. NÃO são medidas técnicas.
   ========================================================================= */
(function () {
  const S = 8.0 / 1315;            // escala px → m (aproximada, ilustrativa)
  const OX = 150, OZ = 817.5;      // centro do modelo (px)
  const X = (px) => (px - OX) * S - 4.0;
  const Z = (py) => (py - OZ) * S;
  const H = 2.6;                   // pé-direito ilustrativo

  const ROOMS = [
    { id: "estar", n: 2, name: "Estar / jantar", r: [1052, 375, 1452, 893], desc: "Sala de estar integrada ao jantar e à cozinha, com acesso direto à sacada da sala.", cam: [2.2, 4.4, 1.2] },
    { id: "cozinha", n: 1, name: "Cozinha / serviço", r: [765, 893, 1452, 1257], desc: "Cozinha com área de serviço integrada e mesa de jantar próxima ao estar.", cam: [1.6, 4.2, 4.6] },
    { id: "sacada-sala", n: 3, name: "Sacada da sala", r: [1060, 245, 1440, 368], desc: "Sacada voltada para a fachada, acessada pelo estar.", cam: [3.6, 3.2, -4.2] },
    { id: "circulacao", n: 4, name: "Circulação", r: [622, 738, 1052, 893], desc: "Distribui o acesso aos quartos, aos banheiros e à área social.", cam: [0.4, 4.6, 3.4] },
    { id: "quarto", n: 5, name: "Quarto", r: [622, 375, 1052, 738], desc: "Segundo dormitório, com espaço para cama e armário.", cam: [-0.2, 4.2, 1.6] },
    { id: "banheiro", n: 6, name: "Banheiro", r: [378, 893, 765, 1105], desc: "Banheiro social com box, acessado pela circulação.", cam: [-1.6, 3.8, 4.4] },
    { id: "suite", n: 7, name: "Suíte", r: [165, 375, 622, 893], desc: "Dormitório principal com banheiro privativo e sacada exclusiva.", cam: [-4.6, 4.6, 1.8] },
    { id: "sacada-suite", n: 8, name: "Sacada da suíte", r: [180, 245, 622, 368], desc: "Segunda sacada do apartamento, acessada pela suíte — diferencial do Layout 1.", cam: [-2.4, 3.2, -4.4] },
    { id: "banheiro-suite", n: 9, name: "Banheiro da suíte", r: [165, 893, 378, 1257], desc: "Banheiro privativo da suíte.", cam: [-4.6, 3.6, 4.6] }
  ];

  // paredes: [x1,y1,x2,y2, tipo]  tipo: e=externa, i=interna
  const WALLS = [
    [150, 368, 1465, 368, "facade"],
    [158, 245, 158, 1265, "e"], [1456, 245, 1456, 1265, "e"],
    [150, 1260, 1310, 1260, "e"], [1410, 1260, 1465, 1260, "e"],
    [622, 245, 622, 750, "i"], [1052, 245, 1052, 745, "i"],
    [622, 738, 760, 738, "i"], [870, 738, 1052, 738, "i"],
    [165, 893, 268, 893, "i"], [360, 893, 640, 893, "i"], [745, 893, 1010, 893, "i"],
    [378, 893, 378, 1260, "i"], [765, 893, 765, 1140, "i"], [1008, 893, 1008, 1005, "i"],
    [378, 1105, 765, 1105, "i"], [1272, 1140, 1272, 1260, "i"]
  ];
  // aberturas na fachada (px x) — porta-janela (pd) ou janela (w)
  const FACADE = [[150, 185, "solid"], [185, 560, "pd"], [560, 760, "solid"], [760, 900, "w"], [900, 1072, "solid"], [1072, 1440, "pd"], [1440, 1465, "solid"]];
  // portas internas: [cx, cy, largura px, orientação parede (h|v), lado de abertura]
  const DOORS = [[815, 738, 110, "h", 1], [314, 893, 92, "h", -1], [692, 893, 105, "h", -1], [1360, 1260, 100, "h", -1], [622, 820, 110, "v", 1]];

  const STYLES = {
    contemporaneo: { label: "Contemporâneo", floor: "#6c6e6f", wall: "#e9e6e0", wood: "#8b4a2f", fabric: "#22384a", accent: "#b45a3c", stone: "#d9d4ca", rug: "#5d6b5a" },
    minimalista: { label: "Minimalista", floor: "#d8d2c7", wall: "#f7f6f2", wood: "#cdb79a", fabric: "#e3e0da", accent: "#9aa09d", stone: "#f0eeea", rug: "#d9d4ca" },
    aconchegante: { label: "Aconchegante", floor: "#a8794f", wall: "#efe6d8", wood: "#7a4e2d", fabric: "#c9b39a", accent: "#b9643f", stone: "#e5dccd", rug: "#c7a37c" },
    sofisticado: { label: "Sofisticado", floor: "#4a4846", wall: "#e7e2da", wood: "#4b3427", fabric: "#1f2c35", accent: "#c6ad82", stone: "#2d2d2d", rug: "#3d4a52" }
  };

  window.ApartmentScene = function (host, opts = {}) {
    if (!Kit.hasWebGL) { Kit.fallback(host, "assets/img/castanheira/maquete-layout-1.jpg"); return null; }
    const v = Kit.viewer(host, { fov: 34, exposure: 0.78, label: "Maquete 3D conceitual do apartamento Layout 1" });
    const { scene, camera, controls } = v;
    const st = Object.assign({}, STYLES[opts.style || "contemporaneo"]);
    const M = {
      floor: Kit.mat(st.floor, { roughness: 0.85 }), wall: Kit.mat(st.wall, { roughness: 0.9 }), wallCap: Kit.mat("#2b2b2b", { roughness: 0.7 }),
      wood: Kit.mat(st.wood, { roughness: 0.55 }), fabric: Kit.mat(st.fabric, { roughness: 0.95 }), accent: Kit.mat(st.accent, { roughness: 0.8 }),
      stone: Kit.mat(st.stone, { roughness: 0.35 }), rug: Kit.mat(st.rug, { roughness: 1 }), white: Kit.mat("#f4f2ee", { roughness: 0.3 }),
      steel: Kit.mat("#9aa1a6", { roughness: 0.3, metalness: 0.7 }), black: Kit.mat("#1d1f21", { roughness: 0.4 }), tile: Kit.mat("#a9a59e", { roughness: 0.4 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0xcfe3ea, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.35, metalness: 0 }),
      slab: Kit.mat("#3b3d40", { roughness: 0.95 }), balc: Kit.mat("#8f8b85", { roughness: 0.9 }), frame: Kit.mat("#2a2c2e", { roughness: 0.5, metalness: 0.3 })
    };
    scene.background = null;
    Kit.sun(scene, { pos: [6, 12, -7], intensity: 1.7, hemi: 0.28, size: 8 });
    const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35); fill.position.set(-8, 6, 8); scene.add(fill);

    const root = new THREE.Group(); scene.add(root);
    const wallsG = new THREE.Group(), furn = new THREE.Group(), floors = new THREE.Group(), glassG = new THREE.Group();
    root.add(floors, wallsG, furn, glassG);

    // base / laje
    const shadowCatcher = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.18 }));
    shadowCatcher.rotation.x = -Math.PI / 2; shadowCatcher.position.y = -0.2; shadowCatcher.receiveShadow = true; scene.add(shadowCatcher);
    root.add(Kit.box(1315 * S + 0.2, 0.2, (1265 - 240) * S + 0.2, M.slab, 0, -0.1, (Z(240) + Z(1265)) / 2, false, true));

    // pisos por ambiente (clicáveis)
    const floorMeshes = [];
    ROOMS.forEach((r) => {
      const [x1, y1, x2, y2] = r.r;
      const isBalc = r.id.startsWith("sacada"), isBath = r.id.startsWith("banheiro");
      const m = (isBalc ? M.balc : isBath ? M.tile : M.floor).clone();
      const f = Kit.box((x2 - x1) * S, 0.03, (y2 - y1) * S, m, (X(x1) + X(x2)) / 2, 0.015, (Z(y1) + Z(y2)) / 2, false, true);
      f.userData.room = r; floors.add(f); floorMeshes.push(f);
      r.center = new THREE.Vector3((X(x1) + X(x2)) / 2, 0.05, (Z(y1) + Z(y2)) / 2);
      r.mesh = f; r.baseColor = m.color.clone();
    });
    // área técnica (não faz parte da legenda)
    floors.add(Kit.box((765 - 378) * S, 0.03, (1260 - 1105) * S, M.slab, (X(378) + X(765)) / 2, 0.015, (Z(1105) + Z(1260)) / 2, false, true));

    // paredes
    const T_E = 0.16, T_I = 0.1;
    function wall(x1, y1, x2, y2, t, h = H, y0 = 0, mat = M.wall) {
      const horiz = y1 === y2;
      const len = horiz ? Math.abs(X(x2) - X(x1)) : Math.abs(Z(y2) - Z(y1));
      const w = horiz ? len + t : t, d = horiz ? t : len + t;
      const b = Kit.box(w, h, d, mat, (X(x1) + X(x2)) / 2, y0 + h / 2, (Z(y1) + Z(y2)) / 2);
      b.userData.wall = { y0, h };
      wallsG.add(b);
      return b;
    }
    WALLS.forEach(([x1, y1, x2, y2, k]) => { if (k !== "facade") wall(x1, y1, x2, y2, k === "e" ? T_E : T_I); });
    FACADE.forEach(([a, b, k]) => {
      if (k === "solid") wall(a, 368, b, 368, T_E);
      else if (k === "pd") { wall(a, 368, b, 368, T_E, H - 2.2, 2.2); glassPane(a, b, 0.02, 2.18); }
      else { wall(a, 368, b, 368, T_E, 1.0, 0); wall(a, 368, b, 368, T_E, H - 2.2, 2.2); glassPane(a, b, 1.0, 2.2); }
    });
    function glassPane(a, b, y0, y1) {
      const g = Kit.box((b - a) * S, y1 - y0, 0.03, M.glass, (X(a) + X(b)) / 2, (y0 + y1) / 2, Z(368), false, false);
      g.userData.wall = { y0, h: y1 - y0, glass: true }; glassG.add(g);
      const fr = Kit.box((b - a) * S, 0.04, 0.06, M.frame, (X(a) + X(b)) / 2, y1, Z(368), false, false); fr.userData.wall = { y0: y1, h: 0.04 }; glassG.add(fr);
      const mid = Kit.box(0.04, y1 - y0, 0.06, M.frame, (X(a) + X(b)) / 2, (y0 + y1) / 2, Z(368), false, false); mid.userData.wall = { y0, h: y1 - y0 }; glassG.add(mid);
    }
    // sacadas: guarda-corpo de vidro + laje
    [[180, 622], [1060, 1440]].forEach(([a, b]) => {
      const g = Kit.box((b - a) * S, 1.05, 0.03, M.glass, (X(a) + X(b)) / 2, 0.55, Z(248), false, false); g.userData.wall = { y0: 0, h: 1.05, glass: true }; glassG.add(g);
      const rail = Kit.box((b - a) * S, 0.04, 0.05, M.frame, (X(a) + X(b)) / 2, 1.08, Z(248)); rail.userData.wall = { y0: 1.06, h: 0.04 }; glassG.add(rail);
    });
    // portas internas (folhas abertas)
    DOORS.forEach(([cx, cy, w, o, side]) => {
      const L = w * S * 0.92;
      const leaf = Kit.box(o === "h" ? 0.04 : L, 2.1, o === "h" ? L : 0.04, M.wood, 0, 1.05, 0);
      if (o === "h") leaf.position.set(X(cx - w / 2) + 0.03, 1.05, Z(cy) + side * L / 2);
      else leaf.position.set(X(cx) + side * L / 2, 1.05, Z(cy - w / 2) + 0.03);
      leaf.userData.wall = { y0: 0, h: 2.1 }; wallsG.add(leaf);
      // verga
      const lint = o === "h" ? Kit.box(w * S, H - 2.1, T_I, M.wall, X(cx), 2.1 + (H - 2.1) / 2, Z(cy)) : Kit.box(T_I, H - 2.1, w * S, M.wall, X(cx), 2.1 + (H - 2.1) / 2, Z(cy));
      lint.userData.wall = { y0: 2.1, h: H - 2.1 }; wallsG.add(lint);
    });

    // mobiliário sugerido (ilustrativo)
    const F = (x1, y1, x2, y2, h, mat, y0 = 0.03) => { const b = Kit.box(Math.abs(x2 - x1) * S, h, Math.abs(y2 - y1) * S, mat, (X(x1) + X(x2)) / 2, y0 + h / 2, (Z(y1) + Z(y2)) / 2); furn.add(b); return b; };
    // suíte
    F(172, 385, 258, 880, 2.2, M.fabric);                  // armário
    F(318, 462, 590, 680, 0.42, M.white); F(330, 470, 470, 672, 0.06, M.fabric, 0.45); // cama + manta
    F(530, 480, 580, 560, 0.12, M.accent, 0.45); F(530, 585, 580, 665, 0.12, M.accent, 0.45); // travesseiros
    F(590, 455, 612, 690, 1.05, M.wood);                   // cabeceira
    F(552, 405, 605, 455, 0.5, M.wood); F(552, 690, 605, 740, 0.5, M.wood); // criados
    // quarto
    F(632, 392, 718, 718, 2.2, M.fabric);
    F(892, 432, 1040, 712, 0.42, M.white); F(900, 440, 1032, 620, 0.06, M.fabric, 0.45); F(920, 645, 1012, 705, 0.12, M.accent, 0.45);
    F(1040, 430, 1050, 720, 0.9, M.wood);
    // estar
    F(1076, 410, 1128, 740, 0.45, M.wood); F(1080, 470, 1092, 690, 0.62, M.black, 0.75); // rack + TV
    F(1145, 418, 1295, 742, 0.012, M.rug);
    F(1305, 412, 1436, 712, 0.42, M.fabric); F(1395, 412, 1436, 712, 0.4, M.fabric, 0.42); // sofá + encosto
    F(1312, 440, 1390, 500, 0.12, M.accent, 0.42); F(1312, 600, 1390, 660, 0.12, M.white, 0.42);
    [[1335, 742], [1392, 742]].forEach(([x, y]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(28 * S, 28 * S, 0.42, 24), M.accent); c.position.set(X(x), 0.24, Z(y)); c.castShadow = true; furn.add(c); });
    // jantar
    F(1020, 902, 1220, 1008, 0.05, M.fabric, 0.72); F(1030, 910, 1040, 1000, 0.72, M.black); F(1200, 910, 1210, 1000, 0.72, M.black);
    [[1050, 860], [1150, 860], [1050, 1040], [1150, 1040]].forEach(([x, y]) => { F(x, y, x + 60, y + 48, 0.45, M.accent); F(x, y < 900 ? y : y + 40, x + 60, y < 900 ? y + 8 : y + 48, 0.45, M.wood, 0.45); });
    // cozinha
    F(780, 1160, 1150, 1250, 0.86, M.fabric); F(780, 1158, 1150, 1252, 0.04, M.stone, 0.86);
    F(878, 1168, 968, 1240, 0.02, M.black, 0.9); F(985, 1175, 1060, 1235, 0.02, M.steel, 0.9);
    F(1158, 1140, 1255, 1250, 1.8, M.black);
    F(785, 910, 905, 1005, 0.86, M.white); F(915, 915, 990, 990, 0.86, M.white);
    F(780, 1160, 1150, 1250, 0.7, M.fabric, 1.55);        // armário superior
    // banheiro da suíte
    F(178, 1038, 272, 1096, 0.4, M.white); F(178, 1038, 200, 1096, 0.75, M.white);
    F(170, 905, 240, 1010, 0.85, M.stone); F(250, 1150, 255, 1252, 2.0, M.glass);
    // banheiro social
    F(395, 930, 520, 1060, 0.02, M.stone); F(520, 930, 524, 1060, 2.0, M.glass);
    F(552, 990, 608, 1088, 0.4, M.white); F(552, 1075, 608, 1095, 0.75, M.white);
    F(650, 1000, 755, 1095, 0.85, M.stone);
    // condensadoras (área técnica)
    [530, 600, 670].forEach((x) => F(x, 1125, x + 60, 1185, 0.6, M.white));
    // plantas decorativas
    [[1430, 270], [200, 280]].forEach(([x, y]) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), Kit.mat("#4f6b45", { roughness: 1 })); p.position.set(X(x), 0.55, Z(y)); p.castShadow = true; furn.add(p); F(x - 20, y - 20, x + 20, y + 20, 0.35, M.accent); });

    // ---- estados ----
    let wallMode = "full"; // full | cut | off
    const clip = [new THREE.Plane(new THREE.Vector3(0, -1, 0), 1.25)];
    const clipMats = [M.wall, M.wood, M.fabric, M.black, M.white, M.glass, M.frame, M.stone, M.accent];
    clipMats.forEach((m) => { m.side = m === M.glass ? THREE.FrontSide : THREE.DoubleSide; });
    function applyWalls(mode) {
      wallMode = mode;
      clipMats.forEach((m) => { m.clippingPlanes = mode === "cut" ? clip : null; m.clipShadows = true; m.needsUpdate = true; });
      wallsG.visible = glassG.visible = mode !== "off";
      // sem paredes: oculta também móveis altos para leitura da planta
      furn.children.forEach((o) => { const h = o.geometry && o.geometry.parameters && o.geometry.parameters.height; o.visible = !(mode === "off" && h && o.position.y + h / 2 > 1.4); });
    }
    applyWalls(opts.walls || "cut");

    function setStyle(key) {
      const s = STYLES[key]; if (!s) return;
      M.floor.color.set(s.floor); M.wall.color.set(s.wall); M.wood.color.set(s.wood); M.fabric.color.set(s.fabric);
      M.accent.color.set(s.accent); M.stone.color.set(s.stone); M.rug.color.set(s.rug);
      ROOMS.forEach((r) => { if (!r.id.startsWith("sacada") && !r.id.startsWith("banheiro")) { r.mesh.material.color.set(s.floor); r.baseColor = r.mesh.material.color.clone(); } });
    }

    // seleção de ambiente
    let selected = null;
    const hl = new THREE.Color("#C6AD82");
    function select(id) {
      selected = ROOMS.find((r) => r.id === id) || null;
      ROOMS.forEach((r) => { r.mesh.material.color.copy(r === selected ? hl : r.baseColor); r.mesh.material.emissive = new THREE.Color(r === selected ? 0x3b2a10 : 0x000000); });
      if (selected) { setFov(34); if (wallMode === "full") applyWalls("cut"), opts.onWalls && opts.onWalls("cut"); v.fly([selected.center.x * 1.15 + 1.4, 6.6, selected.center.z + 5.4], [selected.center.x, 0.2, selected.center.z], 1.3); }
      opts.onSelect && opts.onSelect(selected);
    }
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    let down = null;
    v.renderer.domElement.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
    v.renderer.domElement.addEventListener("pointerup", (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
      const r = v.renderer.domElement.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, camera);
      const hit = ray.intersectObjects(floorMeshes.concat(furn.children), false)[0];
      if (!hit) return;
      let room = hit.object.userData.room;
      if (!room) { const p = hit.point; room = ROOMS.find((rr) => { const [x1, y1, x2, y2] = rr.r; return p.x >= X(x1) && p.x <= X(x2) && p.z >= Z(y1) && p.z <= Z(y2); }); }
      room && select(room.id);
    });

    // vistas
    const VIEWS = {
      iso: [[8.6, 9.6, 9.8], [0, 0, 0.3]],
      top: [[0.01, 14.5, 0.6], [0, 0, 0.25]],
      front: [[0, 3.4, -10.5], [0, 0.8, 0]],
      side: [[11, 3.6, 0.5], [0, 0.8, 0.3]],
      inside: [[X(1395), 1.55, Z(540)], [X(880), 1.0, Z(1120)]]
    };
    function setFov(f) { camera.fov = f; camera.updateProjectionMatrix(); }
    function view(k) { setFov(k === "inside" ? 64 : 34); if (k === "inside") { applyWalls("full"); opts.onWalls && opts.onWalls("full"); controls.minDistance = 0.1; } else controls.minDistance = 1.2; selected = null; ROOMS.forEach((r) => { r.mesh.material.color.copy(r.baseColor); r.mesh.material.emissive = new THREE.Color(0); }); opts.onSelect && opts.onSelect(null); v.fly(VIEWS[k][0], VIEWS[k][1], 1.4); }

    controls.minDistance = 1.2; controls.maxDistance = 22; controls.maxPolarAngle = Math.PI * 0.495;
    camera.position.set(13, 13, 15); controls.target.set(0, 0, 0.2);
    v.start();
    setTimeout(() => v.fly(VIEWS.iso[0], VIEWS.iso[1], App.reduced ? 0 : 2.2), 60);
    let auto = !App.reduced && opts.autoRotate !== false;
    controls.autoRotateSpeed = 0.6; controls.autoRotate = false;
    controls.addEventListener("start", () => { auto = false; controls.autoRotate = false; });
    setTimeout(() => { if (auto) controls.autoRotate = true; }, 2600);

    // rótulos numéricos (como a legenda do book)
    const labels = document.createElement("div"); labels.className = "labels"; host.appendChild(labels);
    ROOMS.forEach((r) => {
      const b = document.createElement("button"); b.className = "label3d"; b.innerHTML = `${r.n}<span class="tip">${r.name}</span>`;
      b.setAttribute("aria-label", r.name); b.onclick = () => select(r.id); labels.appendChild(b); r.el = b;
    });
    v.onFrame(() => {
      ROOMS.forEach((r) => {
        const p = v.project(r.center.clone().setY(wallMode === "full" ? 0.15 : 0.1));
        r.el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`;
        r.el.style.display = p.behind ? "none" : "";
        r.el.classList.toggle("on", r === selected);
      });
    });

    return { select, view, setWalls: applyWalls, setStyle, rooms: ROOMS, styles: STYLES, dispose: () => { labels.remove(); v.dispose(); }, v };
  };
  window.ApartmentScene.STYLES = STYLES;
  window.ApartmentScene.ROOMS = ROOMS;
})();
