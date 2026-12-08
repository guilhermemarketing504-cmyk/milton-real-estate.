/* =========================================================================
   MAQUETE CONCEITUAL DAS TORRES + SIMULAÇÃO DA EVOLUÇÃO DA OBRA
   - O terreno usa a IMPLANTAÇÃO OFICIAL do book como textura (posições das
     áreas comuns conforme a imagem oficial).
   - Volumetria, número de pavimentos, posição das torres e fachadas são
     CONCEITUAIS, inspirados nas perspectivas. Não há arquivos técnicos.
   - A evolução da obra é ilustrativa: não representa cronograma, método
     construtivo ou andamento real.
   ========================================================================= */
(function () {
  const IMG_W = 1638, IMG_H = 768, S = 0.0865; // px da implantação → m (escala estimada)
  const W = (px) => (px - IMG_W / 2) * S, Dz = (py) => (py - IMG_H / 2) * S;
  const FLOORS = 16, FH = 2.9, GF = 4.4;      // pavimentos tipo (ilustrativo), pé-direito, térreo
  const TW = 32, TD = 16.5;                    // pegada aproximada (proporção do pavimento tipo)
  const TOWERS = [{ cx: 315, cy: 150, rot: 0 }, { cx: 712, cy: 452, rot: 0 }];
  const GARAGE = { x1: 962, y1: 405, x2: 1338, y2: 592, levels: 4, fh: 3.0 };

  function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; }
  function facadeTex(long) {
    return tex(long ? 1024 : 512, 96, (g, w, h) => {
      g.fillStyle = "#f1eee8"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#d9d4cb"; g.fillRect(0, h - 8, w, 8);
      const n = long ? 14 : 7, gw = w / n;
      for (let i = 0; i < n; i++) {
        const x = i * gw;
        if (i % 3 === 1) { g.fillStyle = "#2f3134"; g.fillRect(x + 2, 0, gw - 4, h - 8); g.fillStyle = "#3e5563"; g.fillRect(x + gw * 0.2, 18, gw * 0.6, h - 34); continue; }
        const grd = g.createLinearGradient(0, 20, 0, 78); grd.addColorStop(0, "#4b6372"); grd.addColorStop(1, "#22313b");
        g.fillStyle = grd; g.fillRect(x + gw * 0.18, 22, gw * 0.64, 50);
        g.fillStyle = "#e9e5de"; g.fillRect(x + gw * 0.5 - 1, 22, 2, 50);
      }
    });
  }

  window.TowersScene = function (host, opts = {}) {
    const dev = App.dev("castanheira-333");
    if (!Kit.hasWebGL) { Kit.fallback(host, dev.images.towers); return null; }
    const v = Kit.viewer(host, { fov: 32, far: 3000, exposure: 0.82, label: "Maquete 3D conceitual das torres do Castanheira 333" });
    const { scene, camera, controls } = v;
    scene.background = null;
    scene.fog = new THREE.Fog(0xe9e2d6, 260, 620);
    const L = Kit.sun(scene, { pos: [-70, 95, 55], intensity: 2.4, color: 0xffe2bd, hemi: 0.3, size: 95, far: 320 });

    // entorno
    const around = new THREE.Mesh(new THREE.CircleGeometry(420, 64), Kit.mat("#e7e1d5", { roughness: 1 }));
    around.rotation.x = -Math.PI / 2; around.position.y = -0.05; around.receiveShadow = true; scene.add(around);
    // terreno com implantação oficial
    const loader = new THREE.TextureLoader();
    const siteTex = loader.load(dev.images.siteTexture, undefined, undefined, () => { site.material.map = null; site.material.color.set("#d9d3c6"); site.material.needsUpdate = true; console.warn("Textura da implantação indisponível (abra pelo ABRIR PROJETO.bat)."); }); siteTex.encoding = THREE.sRGBEncoding; siteTex.anisotropy = 8;
    const site = new THREE.Mesh(new THREE.PlaneGeometry(IMG_W * S, IMG_H * S), new THREE.MeshStandardMaterial({ map: siteTex, roughness: 0.95, color: 0xd6d6d6, envMapIntensity: 0.2 }));
    site.rotation.x = -Math.PI / 2; site.receiveShadow = true; scene.add(site);
    // camada de terra (estágio "terreno")
    const earthMat = new THREE.MeshStandardMaterial({ color: 0x9c7b5b, roughness: 1, transparent: true, opacity: 0 });
    const earth = new THREE.Mesh(new THREE.PlaneGeometry(IMG_W * S * 0.97, IMG_H * S * 0.9), earthMat);
    earth.rotation.x = -Math.PI / 2; earth.position.y = 0.06; earth.receiveShadow = true; scene.add(earth);

    // materiais
    const M = {
      concrete: Kit.mat("#b9b5ae", { roughness: 0.95 }), white: Kit.mat("#f3f0ea", { roughness: 0.75 }), graphite: Kit.mat("#2c2e31", { roughness: 0.55, metalness: 0.15 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x9fc1cf, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.45 }),
      crane: Kit.mat("#d9a51f", { roughness: 0.5, metalness: 0.3 }), pit: Kit.mat("#6e5641", { roughness: 1 }), wood: Kit.mat("#7b5a3c")
    };
    const fLong = facadeTex(true), fShort = facadeTex(false);
    const bodyMats = [new THREE.MeshStandardMaterial({ map: fShort, roughness: 0.7 }), new THREE.MeshStandardMaterial({ map: fShort, roughness: 0.7 }), M.white, M.white, new THREE.MeshStandardMaterial({ map: fLong, roughness: 0.7 }), new THREE.MeshStandardMaterial({ map: fLong, roughness: 0.7 })];

    const dummy = new THREE.Object3D();
    const built = []; // objetos com função update(p)
    const towersG = new THREE.Group(); scene.add(towersG);

    function instanced(geo, mat, n, place) {
      const im = new THREE.InstancedMesh(geo, mat, n); im.castShadow = true; im.receiveShadow = true;
      for (let i = 0; i < n; i++) { place(dummy, i); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }
      im.count = 0; return im;
    }

    TOWERS.forEach((T) => {
      const g = new THREE.Group(); g.position.set(W(T.cx), 0, Dz(T.cy)); g.rotation.y = T.rot; towersG.add(g);
      // fundação: estacas + bloco
      const piles = instanced(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 10), M.concrete, 24, (d, i) => { d.position.set(-TW / 2 + 2 + (i % 8) * ((TW - 4) / 7), 0.6, -TD / 2 + 2 + Math.floor(i / 8) * ((TD - 4) / 2)); });
      const pit = new THREE.Mesh(new THREE.BoxGeometry(TW + 3, 0.12, TD + 3), M.pit); pit.position.y = 0.08; pit.receiveShadow = true;
      const base = Kit.box(TW + 0.6, 0.6, TD + 0.6, M.concrete, 0, 0.3, 0);
      g.add(pit, piles, base);
      // estrutura: lajes + pilares (instanciados por pavimento)
      const cols = []; for (let a = 0; a < 6; a++) for (let b = 0; b < 3; b++) cols.push([-TW / 2 + 0.6 + a * ((TW - 1.2) / 5), -TD / 2 + 0.6 + b * ((TD - 1.2) / 2)]);
      const levelY = (k) => (k === 0 ? 0.6 : 0.6 + GF + (k - 1) * FH); // base de cada nível
      const NL = FLOORS + 1; // térreo + tipos
      const slabs = instanced(new THREE.BoxGeometry(TW + 0.5, 0.28, TD + 0.5), M.concrete, NL, (d, k) => d.position.set(0, levelY(k + 1) - 0.14, 0));
      const colsM = instanced(new THREE.BoxGeometry(0.55, 1, 0.55), M.concrete, NL * cols.length, (d, i) => { const k = Math.floor(i / cols.length), c = cols[i % cols.length]; const h = k === 0 ? GF : FH; d.position.set(c[0], levelY(k) + h / 2, c[1]); d.scale.set(1, h, 1); });
      // fachada: corpo + molduras grafite + guarda-corpos
      const body = instanced(new THREE.BoxGeometry(TW - 0.4, FH - 0.28, TD - 0.4), bodyMats, FLOORS, (d, k) => d.position.set(0, levelY(k + 1) + (FH - 0.28) / 2, 0));
      const framesX = [-11.5, -2.5, 6.5, 13]; const NF = framesX.length * 2;
      const frames = instanced(new THREE.BoxGeometry(3.4, FH, 1.4), M.graphite, FLOORS * NF, (d, i) => { const k = Math.floor(i / NF), j = i % NF; const side = j < framesX.length ? 1 : -1; const fx = framesX[j % framesX.length] * side; const shift = (k % 2) * 0.0; d.position.set(fx + shift, levelY(k + 1) + FH / 2, side * (TD / 2 + 0.5)); });
      const rails = instanced(new THREE.BoxGeometry(2.9, 1.0, 0.06), M.glass, FLOORS * NF, (d, i) => { const k = Math.floor(i / NF), j = i % NF; const side = j < framesX.length ? 1 : -1; d.position.set(framesX[j % framesX.length] * side, levelY(k + 1) + 0.55, side * (TD / 2 + 1.18)); });
      // térreo / pilotis com vidro
      const lobby = Kit.box(TW - 3, GF - 0.3, TD - 3, M.glass, 0, 0.6 + (GF - 0.3) / 2, 0, false, false);
      const topY = levelY(FLOORS + 1);
      const crown = new THREE.Group();
      crown.add(Kit.box(TW + 0.4, 1.4, TD + 0.4, M.graphite, 0, topY + 0.7, 0), Kit.box(9, 4.2, 6, M.white, 4, topY + 2.1, 0), Kit.box(9.2, 0.4, 6.2, M.graphite, 4, topY + 4.3, 0));
      g.add(slabs, colsM, body, frames, rails, lobby, crown);
      built.push((P) => {
        const fnd = clamp01((P.p - 0.55) / 0.45);
        pit.visible = P.p > 0.4 && P.p < 4.2; piles.count = Math.round(fnd * 24); base.visible = fnd > 0.85; base.scale.y = Math.max(0.01, fnd);
        const sl = Math.round(P.struct * NL); slabs.count = sl; colsM.count = Math.min(NL * cols.length, Math.round(P.struct * NL * cols.length));
        const fc = Math.round(P.fac * FLOORS); body.count = fc; frames.count = fc * NF; rails.count = fc * NF;
        lobby.visible = P.fac > 0.02; crown.visible = P.fac > 0.995;
        P.topH = levelY(Math.max(1, sl));
      });
    });

    // edifício garagem (volumetria conceitual sobre a mancha da implantação)
    const gw = (GARAGE.x2 - GARAGE.x1) * S, gd = (GARAGE.y2 - GARAGE.y1) * S;
    const gar = new THREE.Group(); gar.position.set(W((GARAGE.x1 + GARAGE.x2) / 2), 0, Dz((GARAGE.y1 + GARAGE.y2) / 2)); scene.add(gar);
    const gSlabs = instanced(new THREE.BoxGeometry(gw, 0.35, gd), M.white, GARAGE.levels, (d, k) => d.position.set(0, (k + 1) * GARAGE.fh, 0));
    const gCols = instanced(new THREE.BoxGeometry(0.5, GARAGE.fh, 0.5), M.concrete, GARAGE.levels * 12, (d, i) => { const k = Math.floor(i / 12), j = i % 12; d.position.set(-gw / 2 + 0.5 + (j % 6) * ((gw - 1) / 5), k * GARAGE.fh + GARAGE.fh / 2, j < 6 ? -gd / 2 + 0.5 : gd / 2 - 0.5); });
    const gLouv = instanced(new THREE.BoxGeometry(gw + 0.2, 0.9, gd + 0.2), M.graphite, GARAGE.levels, (d, k) => d.position.set(0, (k + 1) * GARAGE.fh - 0.75, 0));
    gar.add(gSlabs, gCols, gLouv);
    built.push((P) => { gSlabs.count = Math.round(clamp01(P.struct * 2) * GARAGE.levels); gCols.count = gSlabs.count * 12; gLouv.count = Math.round(P.fac * GARAGE.levels); gar.visible = opts.showGarage !== false; });

    // grua
    const crane = new THREE.Group(); crane.position.set(W(520), 0, Dz(300)); scene.add(crane);
    const mast = Kit.box(1.6, 1, 1.6, M.crane, 0, 0.5, 0); crane.add(mast);
    const top = new THREE.Group(); crane.add(top);
    top.add(Kit.box(1.8, 2.4, 1.8, M.crane, 0, 1.2, 0), Kit.box(38, 0.9, 1.1, M.crane, 12, 2.8, 0), Kit.box(2.6, 2, 2.2, M.graphite, -5, 1.6, 0), Kit.box(1.2, 4, 1.2, M.crane, 0, 4.6, 0));
    const hook = Kit.box(0.08, 1, 0.08, M.graphite, 22, 0, 0); top.add(hook);
    built.push((P) => {
      crane.visible = P.p > 1.15 && P.p < 4.55;
      const h = Math.max(12, (P.topH || 10) + 10); mast.scale.y = h; mast.position.y = h / 2; top.position.y = h;
      top.rotation.y = P.t * 0.12; const hl = 6 + Math.sin(P.t * 0.6) * 4; hook.scale.y = hl; hook.position.y = 2.4 - hl / 2;
    });

    // paisagismo (árvores conceituais)
    const trees = new THREE.Group(); scene.add(trees);
    const trunkG = new THREE.CylinderGeometry(0.18, 0.28, 3.2, 6), crownG = new THREE.IcosahedronGeometry(2.1, 1);
    const leaf = Kit.mat("#577a4a", { roughness: 1, flatShading: true }), bark = Kit.mat("#6b5643");
    [[455, 45], [585, 140], [606, 140], [560, 345], [460, 405], [520, 530], [180, 240], [260, 300], [1480, 640], [900, 660], [1010, 230], [1560, 300], [120, 120], [700, 245]].forEach(([x, y], i) => {
      const t = new THREE.Group(); const tr = new THREE.Mesh(trunkG, bark); tr.position.y = 1.6; const cr = new THREE.Mesh(crownG, leaf); cr.position.y = 4; cr.scale.setScalar(0.8 + (i % 4) * 0.12);
      tr.castShadow = cr.castShadow = true; t.add(tr, cr); t.position.set(W(x), 0, Dz(y)); trees.add(t);
    });
    built.push((P) => { const k = clamp01((P.p - 4.2) / 0.6); trees.children.forEach((t) => { t.visible = k > 0.01; t.scale.setScalar(Math.max(0.01, k)); }); earthMat.opacity = 1 - clamp01((P.p - 4.0) / 0.8); earth.visible = earthMat.opacity > 0.01; });

    function clamp01(x) { return Math.max(0, Math.min(1, x)); }
    const P = { p: opts.progress != null ? opts.progress : 5, struct: 1, fac: 1, t: 0 };
    function setProgress(p) {
      P.p = p; P.struct = clamp01((p - 1.15) / 1.85); P.fac = clamp01((p - 3.15) / 1.3);
      built.forEach((f) => f(P));
    }
    setProgress(P.p);
    v.onFrame((dt, t) => { P.t = t / 1000; built.forEach((f) => f(P)); });

    // marcadores das áreas comuns (posição conforme implantação oficial)
    const labels = document.createElement("div"); labels.className = "labels"; host.appendChild(labels);
    const marks = [];
    dev.leisure.forEach((lz) => (lz.pos || []).forEach((pp) => {
      const px = (pp[0] / 100) * IMG_W, py = (pp[1] / 100) * IMG_H;
      const b = document.createElement("button"); b.className = "label3d"; b.innerHTML = `${lz.n === "—" ? "G" : lz.n}<span class="tip">${lz.name}</span>`;
      b.setAttribute("aria-label", lz.name); b.onclick = () => opts.onLeisure && opts.onLeisure(lz);
      labels.appendChild(b); marks.push({ el: b, pos: new THREE.Vector3(W(px), lz.n === "—" ? GARAGE.levels * GARAGE.fh + 1.5 : 1.2, Dz(py)), lz });
    }));
    let showMarks = opts.marks !== false;
    v.onFrame(() => marks.forEach((m) => {
      const vis = showMarks && P.p > 4.6;
      const p = v.project(m.pos); m.el.style.display = vis && !p.behind ? "" : "none";
      m.el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`;
    }));

    const VIEWS = {
      orbit: [[150, 105, 165], [0, 14, 0]],
      top: [[0.1, 230, 8], [0, 0, 0]],
      front: [[0, 26, 175], [0, 22, 0]],
      side: [[-190, 30, 10], [0, 20, 0]],
      street: [[-118, 3.5, 128], [-8, 24, 0]]
    };
    controls.maxPolarAngle = Math.PI * 0.49; controls.minDistance = 30; controls.maxDistance = 420;
    camera.position.set(260, 190, 300); controls.target.set(0, 14, 0);
    v.start();
    v.fly(VIEWS.orbit[0], VIEWS.orbit[1], App.reduced ? 0 : 2.6);
    controls.autoRotateSpeed = 0.5;
    setTimeout(() => { if (!App.reduced && opts.autoRotate !== false && !touched) controls.autoRotate = true; }, 2800);
    let touched = false;
    controls.addEventListener("start", () => { touched = true; controls.autoRotate = false; });

    return {
      setProgress, view: (k) => { controls.autoRotate = false; v.fly(VIEWS[k][0], VIEWS[k][1], 1.6); },
      rotate: (on) => { controls.autoRotate = on; },
      toggleTowers: (on) => { towersG.visible = on; },
      toggleMarks: (on) => { showMarks = on; },
      dispose: () => { labels.remove(); v.dispose(); }, v
    };
  };
})();
