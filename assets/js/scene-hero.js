/* =========================================================================
   CENA DA ABERTURA — composição arquitetônica abstrata (não representa
   nenhum empreendimento real). Volumes esbeltos, luz dourada de fim de tarde
   e o arco do monograma como portal.
   ========================================================================= */
(function () {
  function facadeTexture(seed) {
    const c = document.createElement("canvas"); c.width = 128; c.height = 512;
    const g = c.getContext("2d");
    g.fillStyle = "#24313a"; g.fillRect(0, 0, 128, 512);
    const rows = 26;
    for (let r = 0; r < rows; r++) {
      g.fillStyle = "#1a242b"; g.fillRect(0, 8 + r * 19.5, 128, 11);           // faixa de vidro
      for (let k = 0; k < 6; k++) {
        const lit = ((r * 7 + k * 13 + seed) % 17) === 0;
        if (lit) { g.fillStyle = "rgba(231,197,143,.85)"; g.fillRect(4 + k * 21, 9 + r * 19.5, 17, 9); }
      }
      g.fillStyle = "rgba(198,173,130,.18)"; g.fillRect(0, 19 + r * 19.5, 128, 1);
    }
    for (let k = 0; k <= 6; k++) { g.fillStyle = "#2d3a44"; g.fillRect(k * 21, 0, 2, 512); }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
    return t;
  }

  window.HeroScene = function (host) {
    if (!Kit.hasWebGL) return null;
    const v = Kit.viewer(host, { controls: false, fov: 34, exposure: 1.05, label: "Composição arquitetônica animada" });
    const { scene, camera } = v;
    const petrol = new THREE.Color("#17242D");
    scene.background = petrol;
    scene.fog = new THREE.Fog(petrol, 30, 95);

    const L = Kit.sun(scene, { pos: [-30, 9, 6], intensity: 2.6, color: 0xffc98a, hemi: 0.18, sky: 0x7d93a3, ground: 0x0f181e, size: 40, far: 120 });

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), Kit.mat("#1a2830", { roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    const group = new THREE.Group(); scene.add(group);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xc6ad82, transparent: true, opacity: 0.22 });
    const dark = Kit.mat("#1c2328", { roughness: 0.6 });
    const texes = [facadeTexture(1), facadeTexture(5), facadeTexture(9)];
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const towers = [];
    for (let i = 0; i < 20; i++) {
      const w = 2.6 + rnd() * 2, d = 2.6 + rnd() * 2, h = 10 + rnd() * 26;
      const x = 6 + (i % 5) * 7.5 + rnd() * 3, z = -16 - Math.floor(i / 5) * 9 - rnd() * 3;
      const tx = texes[i % 3].clone(); tx.needsUpdate = true; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1, h / 18);
      const m = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.55, metalness: 0.1, envMapIntensity: 0.35, emissiveMap: tx, emissive: 0xffffff, emissiveIntensity: 0.12 });
      const mats = [m, m, dark, dark, m, m];
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
      b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true;
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), edgeMat); b.add(e);
      group.add(b); towers.push({ b, h, phase: rnd() * 6.28 });
    }
    // partículas de luz (poeira dourada)
    const pg = new THREE.BufferGeometry(); const N = 260; const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = rnd() * 50 - 5; pos[i * 3 + 1] = rnd() * 22; pos[i * 3 + 2] = rnd() * 40 - 30; }
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts3 = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xe8cf9f, size: 0.07, transparent: true, opacity: 0.7, depthWrite: false }));
    scene.add(pts3);

    camera.position.set(-6, 4, 26); camera.lookAt(14, 9, -20);
    const look = new THREE.Vector3(14, 9, -20);
    let mx = 0, my = 0, scrollK = 0, t0 = performance.now();
    const onMove = (e) => { mx = (e.clientX / innerWidth - 0.5); my = (e.clientY / innerHeight - 0.5); };
    const onScroll = () => { scrollK = Math.min(1, window.scrollY / (innerHeight || 1)); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    // entrada: torres "crescem"
    towers.forEach((t, i) => { t.b.scale.y = 0.001; t.b.position.y = 0; });
    const intro = { k: App.reduced ? 1 : 0 };
    if (!App.reduced) gsap.to(intro, { k: 1, duration: 3.2, delay: 0.9, ease: "expo.out" });

    v.onFrame((dt, t) => {
      const s = (t - t0) / 1000;
      towers.forEach((o, i) => {
        const k = Math.min(1, Math.max(0, intro.k * 1.6 - (i % 6) * 0.08 - Math.floor(i / 6) * 0.05));
        o.b.scale.y = Math.max(0.001, k); o.b.position.y = (o.h * o.b.scale.y) / 2;
      });
      const drift = App.reduced ? 0 : Math.sin(s * 0.08) * 1.5;
      const tx = -6 + drift + mx * 2.2 + scrollK * 6, ty = 4 - my * 1.2 + scrollK * 8, tz = 26 - scrollK * 10;
      camera.position.x += (tx - camera.position.x) * 0.04;
      camera.position.y += (ty - camera.position.y) * 0.04;
      camera.position.z += (tz - camera.position.z) * 0.04;
      camera.lookAt(look);
      if (!App.reduced) { pts3.rotation.y = s * 0.01; L.sun.position.x = -18 + Math.sin(s * 0.05) * 4; }
    });
    v.start();
    return { dispose() { window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll); v.dispose(); } };
  };
})();
