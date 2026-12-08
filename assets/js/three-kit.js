/* =========================================================================
   THREE KIT — base comum das cenas 3D (renderer, câmera, controles, tween)
   ========================================================================= */
(function () {
  const K = (window.Kit = {});
  K.hasWebGL = (() => {
    try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); }
    catch (e) { return false; }
  })() && !!window.THREE;

  K.quality = () => {
    const mobile = window.innerWidth <= 900 || /Android|iPhone|iPad/i.test(navigator.userAgent);
    return { dpr: Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2), shadows: true, shadowSize: mobile ? 1024 : 2048, mobile };
  };

  K.viewer = (host, opts = {}) => {
    const Q = K.quality();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: opts.alpha !== false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Q.dpr); renderer.setClearColor(0x000000, 0); renderer.localClippingEnabled = true;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = opts.exposure || 1.0;
    renderer.shadowMap.enabled = opts.shadows !== false;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-label", opts.label || "Visualização 3D interativa");
    renderer.domElement.setAttribute("role", "img");

    const scene = new THREE.Scene();
    if (opts.env !== false && THREE.RoomEnvironment) {
      const pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
      pm.dispose();
    }
    const camera = new THREE.PerspectiveCamera(opts.fov || 38, 1, opts.near || 0.1, opts.far || 2000);
    let controls = null;
    if (opts.controls !== false && THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true; controls.dampingFactor = 0.08;
      controls.screenSpacePanning = true;
    }
    const frames = [];
    let raf = 0, visible = true, running = false, tween = null, last = performance.now();
    function size() {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      opts.onResize && opts.onResize(w, h);
    }
    const ro = new ResizeObserver(size); ro.observe(host);
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) loop(); }, { threshold: 0.01 });
    io.observe(host);
    function loop() {
      if (running) return; running = true;
      const step = (t) => {
        if (!visible || disposed) { running = false; return; }
        const dt = Math.min(0.05, (t - last) / 1000); last = t;
        if (tween) tween.step(t);
        frames.forEach((f) => f(dt, t));
        controls && controls.update();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    let disposed = false;
    const api = {
      renderer, scene, camera, controls, host,
      onFrame: (f) => frames.push(f),
      start: () => { size(); loop(); },
      // anima câmera + alvo até uma nova posição
      fly(pos, target, dur = 1.4) {
        if (App.reduced) dur = 0.01;
        const p0 = camera.position.clone(), t0 = controls ? controls.target.clone() : new THREE.Vector3();
        const p1 = new THREE.Vector3().fromArray(pos), t1 = new THREE.Vector3().fromArray(target);
        const s = performance.now();
        tween = { step(now) {
          let k = Math.min(1, (now - s) / (dur * 1000));
          const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          camera.position.lerpVectors(p0, p1, e);
          if (controls) controls.target.lerpVectors(t0, t1, e); else camera.lookAt(t1);
          if (k >= 1) tween = null;
        } };
      },
      project(v) {
        const p = v.clone().project(camera);
        return { x: (p.x * 0.5 + 0.5) * host.clientWidth, y: (-p.y * 0.5 + 0.5) * host.clientHeight, behind: p.z > 1 };
      },
      dispose() {
        disposed = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        controls && controls.dispose();
        scene.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.map && m.map.dispose(); m.dispose(); });
        });
        renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss();
        renderer.domElement.remove();
      }
    };
    return api;
  };

  // material helper
  K.mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0, envMapIntensity: 0.32 }, o));
  K.box = (w, h, d, mat, x = 0, y = 0, z = 0, cast = true, recv = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = recv; return m;
  };
  K.sun = (scene, o = {}) => {
    const hemi = new THREE.HemisphereLight(o.sky || 0xfff6ea, o.ground || 0x8c7f70, o.hemi || 0.55);
    scene.add(hemi);
    const d = new THREE.DirectionalLight(o.color || 0xfff1dc, o.intensity || 1.6);
    d.position.set(...(o.pos || [8, 14, 6]));
    d.castShadow = true;
    const s = o.size || 10, Q = K.quality();
    d.shadow.mapSize.set(Q.shadowSize, Q.shadowSize);
    Object.assign(d.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 0.5, far: o.far || 60 });
    d.shadow.bias = -0.0004; d.shadow.normalBias = 0.02; d.shadow.radius = 4;
    scene.add(d);
    return { hemi, sun: d };
  };
  K.fallback = (host, img, text) => {
    host.innerHTML = `<img src="${img}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="v-ui"><div class="v-top"><div class="v-badge"><b>Visualização 3D indisponível</b>${text || "Seu dispositivo não oferece suporte a WebGL. Exibindo a imagem oficial ilustrativa."}</div></div></div>`;
  };
})();
