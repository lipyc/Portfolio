/* =========================================================
   Cone de gelado 3D no hero (Three.js + GSAP)
   ========================================================= */
import * as THREE from "three";

const canvas = document.getElementById("hero3d");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0.4, 9);

  /* ---------- Luzes ---------- */
  const hemi = new THREE.HemisphereLight(0xfff4e6, 0xf7a8b8, 1.4);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.PointLight(0xa8d5a2, 18, 20);
  rim.position.set(-4, 2, -2);
  scene.add(rim);

  /* ---------- Luz adaptada ao tema claro/escuro ---------- */
  function setThemeLights(theme) {
    const dark = theme === "dark";
    const target = { hemi: dark ? 0.8 : 1.4, key: dark ? 1.6 : 2.2, rim: dark ? 40 : 18 };
    if (window.gsap) {
      gsap.to(hemi, { intensity: target.hemi, duration: 0.6 });
      gsap.to(key, { intensity: target.key, duration: 0.6 });
      gsap.to(rim, { intensity: target.rim, duration: 0.6 });
    } else { hemi.intensity = target.hemi; key.intensity = target.key; rim.intensity = target.rim; }
    hemi.groundColor.set(dark ? 0x5a2a3a : 0xf7a8b8);
  }
  setThemeLights(document.documentElement.getAttribute("data-theme"));
  window.addEventListener("dolce:theme", (e) => setThemeLights(e.detail));

  /* ---------- Textura do cone (waffle) desenhada em canvas ---------- */
  function waffleTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = "#E2AE68";
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#B57A36";
    g.lineWidth = 10;
    for (let i = -256; i < 512; i += 42) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke();
      g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 3);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  /* ---------- Bola de gelado com forma orgânica ---------- */
  function scoop(color, radius) {
    const geo = new THREE.IcosahedronGeometry(radius, 24);
    const p = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = v.clone().normalize();
      // ondulação suave + "aba" em baixo, como uma bola feita com colher
      let d = 1 + 0.035 * Math.sin(n.x * 9) * Math.cos(n.z * 8) + 0.025 * Math.sin(n.y * 13 + n.x * 5);
      if (n.y < -0.25) d += 0.12 * Math.max(0, Math.sin(Math.atan2(n.z, n.x) * 7)) * (-n.y - 0.25);
      if (n.y < -0.55) d *= 0.86;
      v.copy(n.multiplyScalar(radius * d));
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.6, sheen: 0.6, sheenColor: new THREE.Color(0xffffff) });
    return new THREE.Mesh(geo, mat);
  }

  /* ---------- Montar o gelado ---------- */
  const gelato = new THREE.Group();

  const coneGeo = new THREE.ConeGeometry(0.95, 2.8, 48, 1, true);
  const cone = new THREE.Mesh(coneGeo, new THREE.MeshStandardMaterial({ map: waffleTexture(), roughness: 0.8, side: THREE.DoubleSide }));
  cone.rotation.x = Math.PI;
  cone.position.y = -1.3;
  gelato.add(cone);

  const rimMesh = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.09, 16, 64), new THREE.MeshStandardMaterial({ color: 0xc98d45, roughness: 0.7 }));
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.y = 0.08;
  gelato.add(rimMesh);

  const scoops = [
    scoop(0xf6e2b3, 0.98), // cheesecake / nata
    scoop(0xa8d5a2, 0.88), // pistácio
    scoop(0xf7a8b8, 0.76), // morango
  ];
  const scoopY = [0.55, 1.42, 2.18];
  scoops.forEach((s, i) => { s.position.y = scoopY[i]; s.rotation.y = i * 1.3; gelato.add(s); });

  // Cereja no topo
  const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 32), new THREE.MeshPhysicalMaterial({ color: 0xd9283f, roughness: 0.15, clearcoat: 1 }));
  cherry.position.y = 2.95;
  gelato.add(cherry);
  const stem = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 3.1, 0), new THREE.Vector3(0.08, 3.35, 0), new THREE.Vector3(0.22, 3.5, 0)]), 12, 0.025, 8), new THREE.MeshStandardMaterial({ color: 0x4e7d32 }));
  gelato.add(stem);

  // Granulado colorido sobre as bolas
  const sprinkleGeo = new THREE.CapsuleGeometry(0.025, 0.11, 4, 8);
  const sprinkleCols = [0xf7a8b8, 0x7fc8d6, 0xffc56b, 0xffffff, 0x7b4a32, 0xd9536b];
  for (let i = 0; i < 70; i++) {
    const s = new THREE.Mesh(sprinkleGeo, new THREE.MeshStandardMaterial({ color: sprinkleCols[i % sprinkleCols.length], roughness: 0.4 }));
    const idx = 1 + (i % 2); // nas duas bolas de cima
    const r = (idx === 1 ? 0.88 : 0.76) * 1.02;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.random() * Math.PI * 0.45;
    s.position.set(r * Math.sin(ph) * Math.cos(th), scoopY[idx] + r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th));
    s.lookAt(s.position.clone().multiplyScalar(2));
    s.rotateX(Math.PI / 2);
    s.rotateZ(Math.random() * Math.PI);
    gelato.add(s);
  }

  // Bolacha espetada
  const wafer = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.1, 0.06), new THREE.MeshStandardMaterial({ color: 0xd9a15b, roughness: 0.9 }));
  wafer.position.set(0.45, 2.3, 0.2);
  wafer.rotation.z = -0.5;
  gelato.add(wafer);

  gelato.position.y = -0.7;
  const wrap = new THREE.Group();
  wrap.add(gelato);
  scene.add(wrap);

  /* ---------- Objetos a flutuar à volta ---------- */
  const floaters = new THREE.Group();
  const floatCols = [0xf7a8b8, 0xa8d5a2, 0xffc56b, 0x7fc8d6, 0xb9578a];
  for (let i = 0; i < 14; i++) {
    const isScoop = i % 3 !== 0;
    const m = isScoop
      ? scoop(floatCols[i % floatCols.length], 0.18 + Math.random() * 0.18)
      : new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 12, 24), new THREE.MeshStandardMaterial({ color: floatCols[i % floatCols.length], roughness: 0.5 }));
    const a = (i / 14) * Math.PI * 2;
    m.position.set(Math.cos(a) * (2.6 + Math.random() * 1.6), (Math.random() - 0.5) * 5, Math.sin(a) * 1.5 - 1.5);
    m.userData = { a, speed: 0.3 + Math.random() * 0.5, base: m.position.y };
    floaters.add(m);
  }
  wrap.add(floaters);

  /* ---------- Layout responsivo ---------- */
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const mobile = w < 820;
    wrap.position.x = mobile ? 0 : 2.4;
    wrap.position.y = mobile ? 1.2 : 0;
    wrap.scale.setScalar(mobile ? 0.78 : 1);
  }
  window.addEventListener("resize", resize);
  resize();

  /* ---------- Interação: rato + scroll ---------- */
  const pointer = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX / innerWidth - 0.5;
    pointer.y = e.clientY / innerHeight - 0.5;
  });

  const scrollState = { spin: 0, lift: 0 };
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(scrollState, { spin: Math.PI * 1.5, lift: 2.5, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // Entrada: as bolas caem para dentro do cone
    const intro = () => {
      scoops.forEach((s, i) => gsap.from(s.position, { y: scoopY[i] + 6, duration: 1.2, delay: 0.15 * i, ease: "bounce.out" }));
      gsap.from([cherry.position, stem.position, wafer.position], { y: "+=7", duration: 1.2, delay: 0.5, ease: "bounce.out" });
      gsap.from(wrap.rotation, { y: -Math.PI, duration: 1.8, ease: "power3.out" });
      gsap.from(floaters.scale, { x: 0, y: 0, z: 0, duration: 1.4, delay: 0.4, ease: "back.out(2)" });
    };
    if (document.getElementById("loader")) window.addEventListener("dolce:intro", intro, { once: true });
    else intro();
  }

  /* ---------- Loop de render (pausa fora do ecrã) ---------- */
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const t = clock.getElapsedTime();
    const idle = reduced ? 0 : t * 0.35;
    gelato.rotation.y += ((pointer.x * 0.8 + idle + scrollState.spin) - gelato.rotation.y) * 0.06;
    gelato.rotation.x += ((pointer.y * 0.25) - gelato.rotation.x) * 0.06;
    gelato.position.y = -0.7 + Math.sin(t * 1.2) * 0.08 + scrollState.lift;
    floaters.children.forEach((m) => {
      const u = m.userData;
      m.position.y = u.base + Math.sin(t * u.speed + u.a) * 0.4;
      m.rotation.x += 0.004; m.rotation.y += 0.006;
    });
    floaters.rotation.y = t * 0.05;
    renderer.render(scene, camera);
  }
  tick();
}
