/* e.cabinet: 3D counter (Three.js r147) + scroll motion (GSAP 3 + ScrollTrigger).
   Everything here is an enhancement: if WebGL or a library is missing the SVG
   illustrations and CSS animations already on the page stay in place.
   Three.js (~600KB) is not in the page: it is fetched only when a 3D stage is
   wanted. Large screens fetch it once the page is idle; phones, touch screens
   and Save-Data connections keep the SVG and offer a "Lihat dalam 3D" button. */
{
const T_=(k,d)=>window.ecabT?window.ecabT(k):d;
const G = window.gsap, ST = window.ScrollTrigger;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const t0 = parseFloat(getComputedStyle(root).getPropertyValue('--t0')) || .2;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let rs = 11; const rnd = () => (rs = rs * 16807 % 2147483647) / 2147483647;
const hasGL = (() => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))) } catch (e) { return false } })();
const animate = !!G && !reduce;
if (G && ST) G.registerPlugin(ST);

/* ---------- 3D ---------- */
const makeKit = T => {
  if (T.ColorManagement) T.ColorManagement.legacyMode = false;
  const ctex = (w, h, fn, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t };
  const woodTex = (b, d, l) => ctex(1024, 256, (g, w, h) => {
    g.fillStyle = b; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 170; i++) { const y = rnd() * h, amp = 1 + rnd() * 5, f = .003 + rnd() * .008, ph = rnd() * 6; g.globalAlpha = .05 + rnd() * .14; g.strokeStyle = rnd() < .55 ? d : l; g.lineWidth = .5 + rnd() * 2.4; g.beginPath(); for (let x = 0; x <= w; x += 12) { const yy = y + Math.sin(x * f + ph) * amp; x ? g.lineTo(x, yy) : g.moveTo(x, yy) } g.stroke() }
    g.globalAlpha = 1 });
  const quartzTex = () => ctex(1024, 512, (g, w, h) => {
    g.fillStyle = '#f3f3f1'; g.fillRect(0, 0, w, h); g.filter = 'blur(1.2px)';
    for (let i = 0; i < 10; i++) { g.strokeStyle = i % 3 ? 'rgba(160,162,170,.35)' : 'rgba(115,118,128,.55)'; g.lineWidth = .7 + rnd() * 2.4; g.beginPath(); let x = rnd() * w, y = -10; g.moveTo(x, y); while (y < h + 10) { x += (rnd() - .5) * 110; y += 24 + rnd() * 60; g.lineTo(x, y) } g.stroke() }
    g.filter = 'none'; for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(110,110,120,${rnd() * .09})`; g.fillRect(rnd() * w, rnd() * h, 1.6, 1.6) } });
  const glowTex = ctex(8, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff'); gr.addColorStop(.22, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h) });
  const floorAlpha = ctex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, '#fff'); gr.addColorStop(.4, '#aaa'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, w, h) }, false);
  const P = o => new T.MeshPhysicalMaterial(o);
  const LED_ON = new T.Color(0xeef4ff), LED_OFF = new T.Color(0x3a3d4c);

  const textures = {};
  const tex = k => textures[k] || (textures[k] = k === 'oak' ? woodTex('#b78a5c', '#7a5230', '#dcb88e') : k === 'walnut' ? woodTex('#5a3923', '#2b1a0e', '#80583a') : quartzTex());
  const mats = name => {
    const chrome = P({ color: 0xf0f1f5, metalness: 1, roughness: .16 });
    const brushed = P({ color: 0xc6c9d1, metalness: 1, roughness: .35 });
    const quartz = P({ map: tex('quartz'), roughness: .12, clearcoat: 1, clearcoatRoughness: .04 });
    return {
      Essential: { front: P({ color: 0xe4e5e8, roughness: .62 }), top: P({ color: 0x5a5d67, roughness: .5 }), fluted: false, handles: true, handle: P({ color: 0xa9acb5, metalness: .9, roughness: .5 }), led: 0 },
      Signature: { front: P({ map: tex('oak'), roughness: .48 }), top: P({ color: 0xf2f2f0, roughness: .28, clearcoat: .3 }), fluted: false, handles: true, handle: brushed, led: 1 },
      Premium: { front: P({ map: tex('walnut'), roughness: .32, clearcoat: .7, clearcoatRoughness: .18 }), top: quartz, fluted: true, handles: false, handle: brushed, led: 1.15 },
      Hero: { front: P({ color: 0x1d2163, roughness: .26, clearcoat: .9, clearcoatRoughness: .12 }), top: quartz, fluted: false, handles: true, handle: chrome, led: 1.15, chrome }
    }[name];
  };
  const glowMat = () => new T.MeshBasicMaterial({ map: glowTex, color: 0xd9e6ff, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: .5 });

  const logoMesh = mat => {
    const polys = [[[70, 0], [251, 0], [225, 26], [44, 26]], [[19, 51], [200, 51], [173, 78], [44, 78], [69, 103], [146, 103], [90, 159], [0, 69]]];
    const grp = new T.Group();
    polys.forEach(p => { const s = new T.Shape(); p.forEach(([x, y], j) => { const X = (x - 126) / 400, Y = -(y - 80) / 400; j ? s.lineTo(X, Y) : s.moveTo(X, Y) }); const me = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelThickness: .004, bevelSize: .003, bevelSegments: 2 }), mat); me.castShadow = true; grp.add(me) });
    return grp;
  };

  /* the counter: high front wall + ledge for customers, low desk with drawers for staff */
  const counter = kind => {
    const L = 2.6, H = 1.0, g = new T.Group();
    const box = (w, h, d, m) => { const me = new T.Mesh(new T.BoxGeometry(w, h, d), m); me.castShadow = true; me.receiveShadow = true; return me };
    const carcass = P({ color: 0x1a1d55, roughness: .6 });
    const darkM = P({ color: 0x07081c, roughness: .9 });
    const plinth = box(L - .08, .08, .48, darkM); plinth.position.set(0, .04, .02); g.add(plinth);
    const desk = new T.Group(); g.add(desk);
    const body = box(L - .04, .70, .5, carcass); body.position.set(0, .43, 0); desk.add(body);
    const work = box(L, .03, .6, carcass); work.position.set(0, .795, -.02); desk.add(work);
    const fronts = [], drawers = [], handles = [];
    const inner = P({ color: 0xe9e9ec, roughness: .7 });
    [-1.04, -.52, 0, .52, 1.04].forEach((x, i) => {
      if (i === 1 || i === 3) {
        for (let k = 0; k < 3; k++) {
          const dg = new T.Group(); const fr = box(.5, .22, .02, carcass); dg.add(fr); fronts.push(fr);
          const bd = box(.46, .16, .42, inner); bd.position.set(0, -.01, .22); dg.add(bd);
          const hd = box(.18, .012, .022, carcass); hd.position.set(0, .07, -.02); dg.add(hd); handles.push(hd);
          dg.position.set(x, .78 - .115 - k * .233, -.26); desk.add(dg); drawers.push(dg);
        }
      } else {
        const fr = box(.5, .68, .02, carcass); fr.position.set(x, .43, -.26); desk.add(fr); fronts.push(fr);
        const hd = box(.012, .18, .022, carcass); hd.position.set(x + (i < 2 ? .21 : -.21), .6, -.28); desk.add(hd); handles.push(hd);
      }
    });
    const wall = new T.Group(); g.add(wall);
    const ww = box(L, H, .05, carcass); ww.position.set(0, .08 + H / 2, .30); wall.add(ww);
    const skin = box(L, H, .012, carcass); skin.position.set(0, .08 + H / 2, .331); wall.add(skin);
    const n = Math.floor(L / .034), fl = new T.InstancedMesh(new T.CylinderGeometry(.016, .016, H - .004, 10), carcass, n), d = new T.Object3D();
    for (let i = 0; i < n; i++) { d.position.set(-L / 2 + .017 + i * .034, .08 + H / 2, .338); d.updateMatrix(); fl.setMatrixAt(i, d.matrix) }
    fl.castShadow = fl.receiveShadow = true; wall.add(fl);
    const ledge = box(L + .12, .035, .34, carcass); ledge.position.set(0, .08 + H + .0175, .33); g.add(ledge);
    const ledM = new T.MeshBasicMaterial({ color: LED_ON.clone(), toneMapped: false });
    const led = new T.Mesh(new T.BoxGeometry(L - .06, .006, .012), ledM); led.position.set(0, .08 + H - .006, .35); g.add(led);
    const glowM = glowMat(); const glow = new T.Mesh(new T.PlaneGeometry(L - .06, .5), glowM); glow.position.set(0, .08 + H - .25, .358); g.add(glow);
    const wash = new T.SpotLight(0xdfe8ff, 1.2, 1.6, 1.2, .8, 1.5); wash.position.set(0, 1.07, .43); wash.target.position.set(0, .2, .36); g.add(wash, wash.target);
    const grooves = [];
    const ledState = { v: 1 };
    const setLed = v => { ledState.v = v; ledM.color.copy(LED_OFF).lerp(LED_ON, Math.min(v, 1)); glowM.opacity = .5 * v; wash.intensity = 1.2 * v };
    const apply = tm => {
      [skin, ...fronts].forEach(m => m.material = tm.front);
      work.material = ledge.material = tm.top;
      fl.material = tm.front; fl.visible = tm.fluted;
      handles.forEach(h => { h.material = tm.handle; h.visible = tm.handles });
      [tm.front, tm.top, tm.handle].forEach(m => m.envMapIntensity = m.metalness > .5 ? 1 : .4);
      setLed(tm.led);
    };
    if (kind === 'hero') {
      const ch = mats('Hero').chrome;
      [0, 1, 2].forEach(i => { const len = L * .74 - i * .18, h = .03, s = new T.Shape(); s.moveTo(0, 0); s.lineTo(len, 0); s.lineTo(len + h, h); s.lineTo(h, h); s.closePath(); const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .01, bevelEnabled: false }), ch); m.position.set(-L / 2 + .16 + i * .13, .08 + H * (.74 - i * .2), .336); m.castShadow = true; wall.add(m); grooves.push(m) });
    }
    return { g, apply, setLed, ledState, drawers, grooves, parts: { plinth, desk, wall, ledge } };
  };

  /* hero: a reception counter as we build them on site. White solid-surface cap,
     oak front, warm LED hidden under the cap, rounded end, staff desk behind. */
  const LED_W = new T.Color(0xffe9cc);
  const heroCounter = () => {
    const g = new T.Group(), R = .3, X0 = -1.2, X1 = .9;
    const plan = off => { const s = new T.Shape(), r = R + off; s.moveTo(X0 - off, -r); s.lineTo(X1, -r); s.absarc(X1, 0, r, -Math.PI / 2, Math.PI / 2, false); s.lineTo(X0 - off, r); s.closePath(); return s };
    const slab = (off, y0, h, m, b = 0) => { const geo = new T.ExtrudeGeometry(plan(off - b), { depth: h - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 56 }); geo.rotateX(-Math.PI / 2); const me = new T.Mesh(geo, m); me.position.y = y0 + b; me.castShadow = me.receiveShadow = true; return me };
    const box = (w, h, d, m) => { const me = new T.Mesh(new T.BoxGeometry(w, h, d), m); me.castShadow = me.receiveShadow = true; return me };
    const oakT = woodTex('#c79c6a', '#8a5f38', '#e6c69d'); oakT.wrapS = oakT.wrapT = T.RepeatWrapping; oakT.repeat.set(.42, 1.3);
    const qT = quartzTex(); qT.wrapS = qT.wrapT = T.RepeatWrapping; qT.repeat.set(.42, .9);
    const white = P({ color: 0xf2f0eb, roughness: .3, clearcoat: .45, clearcoatRoughness: .22 });
    const oak = P({ map: oakT, roughness: .55 });
    const quartz = P({ map: qT, roughness: .14, clearcoat: 1, clearcoatRoughness: .05 });
    const dark = P({ color: 0x17171c, roughness: .85 });
    const metal = P({ color: 0xc9c7c2, metalness: 1, roughness: .3 });
    const plinth = slab(-.075, 0, .08, dark); g.add(plinth);
    const body = new T.Group(); body.add(slab(-.03, .08, .72, oak)); g.add(body);
    const cap = new T.Group(); cap.add(slab(.008, .80, .23, white, .012)); g.add(cap);
    const top = slab(.022, 1.03, .026, quartz, .006); g.add(top);
    /* LED strip under the cap and its glow washing down the oak */
    const ledM = new T.MeshBasicMaterial({ color: LED_W.clone(), toneMapped: false });
    const ring = plan(-.004); ring.holes.push(plan(-.022));
    const lg = new T.ExtrudeGeometry(ring, { depth: .008, bevelEnabled: false, curveSegments: 56 }); lg.rotateX(-Math.PI / 2);
    const led = new T.Mesh(lg, ledM); led.position.y = .79; g.add(led);
    const r = R - .03 + .004, pts = [];
    for (let i = 0; i < 10; i++) pts.push([X0 + .03 - .004, -r + 2 * r * i / 10]);
    for (let i = 0; i <= 24; i++) pts.push([X0 + .03 + (X1 - X0 - .03) * i / 24, r]);
    for (let i = 1; i <= 40; i++) { const a = Math.PI / 2 - Math.PI * i / 40; pts.push([X1 + r * Math.cos(a), r * Math.sin(a)]) }
    const pos = [], uv = [], idx = [], n = pts.length;
    pts.forEach(([x, z], i) => { pos.push(x, .79, z, x, .79 - .46, z); uv.push(i / (n - 1), 1, i / (n - 1), 0); if (i < n - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } });
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); rg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); rg.setIndex(idx);
    const glowM = glowMat(); glowM.color.set(0xffd9a8); glowM.side = T.DoubleSide; const glow = new T.Mesh(rg, glowM); g.add(glow);
    const washes = [[-.55, .3], [.45, .3], [1.12, .05]].map(([x, z]) => { const w = new T.SpotLight(0xffdcae, 1.5, 1.4, 1.1, .9, 1.6); w.position.set(x, .78, z + .14); w.target.position.set(x, .05, z + .1); g.add(w, w.target); return w });
    /* staff side, built into the counter: a full-length low desk fixed to the back
       of the high front, end panels down to the floor, drawers on the right */
    const back = new T.Group(); g.add(back);
    const skin = box(X1 - X0 - .03, .72, .008, P({ color: 0xcfccc6, roughness: .7 })); skin.position.set((X0 + .03 + X1) / 2, .44, -(R - .03) - .004); back.add(skin);
    const D = .5, zc = -R - D / 2, dw = X1 - X0;
    const desk = box(dw, .03, D, white); desk.position.set((X0 + X1) / 2, .735, zc); back.add(desk);
    [X0 + .0125, X1 - .0125].forEach(x => { const e = box(.025, .72, D, white); e.position.set(x, .36, zc); back.add(e) });
    const pw = .46, px = X1 - .025 - pw / 2;
    const ped = box(pw, .64, D - .04, white); ped.position.set(px, .4, zc + .01); back.add(ped);
    const kick = box(pw, .08, D - .08, dark); kick.position.set(px, .04, zc + .03); back.add(kick);
    const under = box(dw - pw - .05, .012, D - .02, P({ color: 0xb9b6b0, roughness: .8 })); under.position.set(X0 + .025 + (dw - pw - .05) / 2, .714, zc); back.add(under);
    const drawers = [];
    for (let k = 0; k < 3; k++) {
      const dg = new T.Group();
      const fr = box(pw - .02, .2, .014, white); dg.add(fr);
      const hd = box(.16, .012, .02, metal); hd.position.set(0, .07, -.016); dg.add(hd);
      dg.position.set(px, .62 - k * .212, -R - D + .005); back.add(dg); drawers.push(dg);
    }
    const mon = new T.Group(); back.add(mon);
    const scr = box(.56, .33, .025, P({ color: 0x101014, roughness: .4 })); scr.position.y = .27; mon.add(scr);
    const glass = new T.Mesh(new T.PlaneGeometry(.53, .3), new T.MeshBasicMaterial({ color: 0x1e2a44, toneMapped: false })); glass.position.set(0, .27, -.0135); glass.rotation.y = Math.PI; mon.add(glass);
    const arm = box(.03, .14, .03, metal); arm.position.y = .07; mon.add(arm);
    const foot = box(.18, .012, .14, metal); mon.add(foot);
    mon.position.set(-.35, .75, -R - .16);
    const ledState = { v: 1 };
    const setLed = v => { ledState.v = v; ledM.color.copy(LED_OFF).lerp(LED_W, Math.min(v, 1)); glowM.opacity = .6 * v; washes.forEach(w => w.intensity = 1.5 * v) };
    return { g, setLed, ledState, drawers, grooves: [], parts: { plinth, body, cap, top, back } };
  };

  const stage = (el, kind) => {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .9;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.setClearColor(0, 0);
    const cv = renderer.domElement; cv.className = 'gl'; cv.setAttribute('aria-hidden', 'true'); el.appendChild(cv);
    const scene = new T.Scene();
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; pm.dispose();
    scene.add(kind === 'hero' ? new T.HemisphereLight(0xfff1e0, 0x1b1c30, .3) : new T.HemisphereLight(0xaab8ff, 0x0b0c27, .12));
    const key = new T.DirectionalLight(kind === 'hero' ? 0xfff3e4 : 0xffffff, .95); key.position.set(-2.5, 4.2, 3.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: .5, far: 14 }); key.shadow.radius = 4; key.shadow.bias = -.0004; scene.add(key);
    const rim = new T.DirectionalLight(0x8fa4ff, .55); rim.position.set(2.5, 2.4, -3.5); scene.add(rim);
    const floor = new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshStandardMaterial({ color: kind === 'hero' ? 0xb9b4ac : 0x0a0b2a, roughness: kind === 'hero' ? .4 : .62, alphaMap: floorAlpha, transparent: true, depthWrite: false }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const c = kind === 'hero' ? heroCounter() : counter(kind); scene.add(c.g);
    const extra = {};
    if (kind === 'hero') {
      const bw = new T.Group(); bw.position.z = -1.15; scene.add(bw);
      const base = new T.Mesh(new T.BoxGeometry(7.5, 2.7, .04), P({ color: 0x2a2d47, roughness: .88 })); base.position.y = 1.35; base.receiveShadow = true; bw.add(base);
      /* walnut slat feature wall with a backlit logo and a warm cove light */
      const sl = new T.Group(); bw.add(sl);
      const backing = new T.Mesh(new T.BoxGeometry(2.9, 2.5, .02), P({ color: 0x120e0b, roughness: .9 })); backing.position.set(0, 1.25, .03); backing.receiveShadow = true; sl.add(backing);
      const wT = woodTex('#6e4629', '#3a2414', '#946743'); wT.center.set(.5, .5); wT.rotation = Math.PI / 2;
      const ns = 44, sg = new T.InstancedMesh(new T.BoxGeometry(.042, 2.5, .03), P({ map: wT, roughness: .5, clearcoat: .25 }), ns), d = new T.Object3D();
      for (let i = 0; i < ns; i++) { d.position.set(-1.45 + .021 + i * (2.9 - .042) / (ns - 1), 1.25, .055); d.updateMatrix(); sg.setMatrixAt(i, d.matrix) }
      sg.castShadow = sg.receiveShadow = true; sl.add(sg);
      const coveM = new T.MeshBasicMaterial({ color: LED_W.clone(), toneMapped: false }), coveG = glowMat(); coveG.color.set(0xffd9a8);
      const cove = new T.Mesh(new T.BoxGeometry(2.9, .012, .02), coveM); cove.position.set(0, 2.5, .09); bw.add(cove);
      const cg = new T.Mesh(new T.PlaneGeometry(2.9, 1.4), coveG); cg.position.set(0, 1.8, .075); bw.add(cg);
      const haloT = ctex(256, 256, (g2, w, h) => { const gr = g2.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.45, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, w, h) });
      const halo = new T.Mesh(new T.PlaneGeometry(1.2, .8), new T.MeshBasicMaterial({ map: haloT, color: 0xffd6a0, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: .5 })); halo.position.set(0, 1.66, .08); bw.add(halo);
      const logo = logoMesh(P({ color: 0xe9e6df, metalness: 1, roughness: .28 })); logo.position.set(0, 1.66, .11); bw.add(logo);
      const pend = [];
      [-.62, .62].forEach(x => {
        const p = new T.Group();
        const cord = new T.Mesh(new T.CylinderGeometry(.004, .004, 1.4, 6), P({ color: 0x111114, roughness: .6 })); cord.position.y = .78; p.add(cord);
        const shade = new T.Mesh(new T.CylinderGeometry(.065, .065, .3, 32), P({ color: 0x18181c, roughness: .55, metalness: .2 })); p.add(shade);
        const bulb = new T.Mesh(new T.CircleGeometry(.055, 24), new T.MeshBasicMaterial({ color: 0xfff1da, toneMapped: false })); bulb.rotation.x = Math.PI / 2; bulb.position.y = -.151; p.add(bulb);
        p.position.set(x, 2.05, .33); scene.add(p); pend.push(p);
        const sp = new T.SpotLight(0xffe6c4, 1.6, 3, .5, .6, 1.4); sp.position.set(x, 1.88, .33); sp.target.position.set(x, 1.0, .33); scene.add(sp, sp.target);
      });
      const cove1 = { v: 1 };
      Object.assign(extra, { slats: sl, logo, pend, cove: cove1, setCove: v => { cove1.v = v; coveM.color.copy(LED_OFF).lerp(LED_W, Math.min(v, 1)); coveG.opacity = .5 * v; halo.material.opacity = .5 * v } });
    }
    const cam = new T.PerspectiveCamera(kind === 'hero' ? 28 : 30, 1, .1, 60);
    const camBase = kind === 'hero' ? new T.Vector3(3.1, 1.85, 4.9) : new T.Vector3(3.0, 2.1, 4.6);
    const look = kind === 'hero' ? new T.Vector3(0, .85, -.3) : new T.Vector3(0, .5, 0);
    const camOff = { d: 1, y: 0 };
    const st = { rot: kind === 'hero' ? .05 : .15, target: 0, drag: false, scroll: 0, last: -9e9 }; st.target = st.rot;
    let fitK = 1;
    const fit = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; fitK = Math.max(1, (kind === 'hero' ? 1.2 : 1.15) / cam.aspect); cam.updateProjectionMatrix() };
    const ro = new ResizeObserver(fit); ro.observe(el); fit();
    cv.style.touchAction = 'pan-y';
    let px = 0;
    cv.addEventListener('pointerdown', e => { st.drag = true; px = e.clientX; try { cv.setPointerCapture(e.pointerId) } catch (er) { } el.classList.add('grab') });
    cv.addEventListener('pointermove', e => { if (!st.drag) return; st.target += (e.clientX - px) * .008; px = e.clientX; st.last = performance.now() });
    const up = () => { st.drag = false; el.classList.remove('grab') }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    let vis = true; const io = new IntersectionObserver(es => { vis = es[0].isIntersecting }); io.observe(el);
    const clock = new T.Clock();
    const tick = () => {
      requestAnimationFrame(tick); if (!vis || document.hidden) return;
      const t = clock.getElapsedTime();
      let goal = st.target;
      if (kind === 'hero' && !st.drag && performance.now() - st.last > 2500 && !reduce) goal += Math.sin(t * .35) * .14;
      st.rot += (goal - st.rot) * .07; c.g.rotation.y = st.rot + st.scroll;
      const k = fitK * camOff.d; cam.position.set(camBase.x * k, camBase.y + camOff.y, camBase.z * k); cam.lookAt(look);
      renderer.render(scene, cam);
    };
    scene.traverse(o => { const m = o.material; if (m && 'envMapIntensity' in m) m.envMapIntensity = m.metalness > .5 ? 1 : .4 });
    c.envFix = () => c.g.traverse(o => { const m = o.material; if (m && 'envMapIntensity' in m) m.envMapIntensity = m.metalness > .5 ? 1 : .4 });
    el.classList.add('has3d');
    tick();
    return { c, st, camOff, extra };
  };

  /* hero */
  const startHero = () => {
  const heroEl = $('#heroStage');
  try {
    if (heroEl && !heroEl.classList.contains('has3d')) {
      const h = stage(heroEl, 'hero'), c = h.c, x = h.extra;
      if (animate) {
        const tl = G.timeline({ delay: t0 });
        c.setLed(0); x.setCove(0);
        tl.from(h.camOff, { d: 1.45, y: .6, duration: 2.8, ease: 'power3.out' }, 0)
          .from(x.slats.scale, { y: .001, duration: 1.2, ease: 'power3.inOut' }, 0)
          .from(c.parts.plinth.position, { y: -.6, duration: .7, ease: 'power3.out' }, .2)
          .from(c.parts.body.position, { y: -1.2, duration: .9, ease: 'power3.out' }, .3)
          .from(c.parts.back.position, { y: -1.2, duration: .9, ease: 'power3.out' }, .4)
          .from(c.parts.cap.position, { y: '+=1.4', duration: .85, ease: 'back.out(1.3)' }, .85)
          .from(c.parts.top.position, { y: '+=1.4', duration: .85, ease: 'back.out(1.3)' }, 1.0)
          .from(x.pend.map(p => p.position), { y: '+=1.2', duration: 1, ease: 'power3.out', stagger: .1 }, .6)
          .from(x.logo.children[0].position, { x: .9, duration: .8, ease: 'power4.out' }, 1.4)
          .from(x.logo.children[1].position, { x: -.9, duration: .8, ease: 'power4.out' }, 1.5)
          .to(c.ledState, { keyframes: [{ v: .8, duration: .07 }, { v: .1, duration: .08 }, { v: 1, duration: .09 }, { v: .35, duration: .07 }, { v: 1.15, duration: .25 }], onUpdate: () => c.setLed(c.ledState.v) }, 1.9)
          .to(x.cove, { keyframes: [{ v: .7, duration: .08 }, { v: .1, duration: .1 }, { v: 1, duration: .25 }], onUpdate: () => x.setCove(x.cove.v) }, 2.1);
        if (ST) ST.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8, onUpdate: s => { h.st.scroll = s.progress * .9 } });
      }
    }
  } catch (e) { heroEl && heroEl.classList.remove('has3d'); heroEl && heroEl.querySelector('.gl')?.remove(); console.warn('3D hero off', e) }
  };

  /* materials */
  const startMat = () => {
  const matEl = $('#xsec3d');
  try {
    if (matEl && !matEl.classList.contains('has3d')) {
      const m = stage(matEl, 'mat'), c = m.c, cache = {};
      const get = k => cache[k] || (cache[k] = mats(k));
      const cur = () => ($('#seg [aria-pressed="true"]') || {}).dataset?.t || 'Signature';
      c.apply(get(cur()));
      let open = false;
      const btn = $('#xback');
      const turn = o => {
        open = o; btn.setAttribute('aria-pressed', o); btn.dataset.i = o ? 'xclose' : 'xopen'; btn.textContent = T_(btn.dataset.i, o ? 'Tutup laci dan pusing ke depan' : 'Lihat belakang dan buka laci');
        const base = o ? Math.PI + .15 : .15; m.st.target = base + Math.PI * 2 * Math.round((m.st.rot - base) / (Math.PI * 2));
        c.drawers.forEach((d, i) => { const z = o ? -.26 - .34 : -.26; if (animate) G.to(d.position, { z, duration: .7, delay: o ? .55 + (i % 3) * .1 : (i % 3) * .05, ease: 'power3.inOut' }); else d.position.z = z });
      };
      btn.addEventListener('click', () => turn(!open));
      window.ecab3d = { tier: k => { const tm = get(k); const v = tm.led; c.apply(tm); if (animate) { c.setLed(0); G.to(c.ledState, { v, duration: .6, delay: .15, onUpdate: () => c.setLed(c.ledState.v) }); G.fromTo(c.g.scale, { x: .96, y: .96, z: .96 }, { x: 1, y: 1, z: 1, duration: .7, ease: 'back.out(2)' }) } } };
    }
  } catch (e) { matEl && matEl.classList.remove('has3d'); matEl && matEl.querySelector('.gl')?.remove(); console.warn('3D materials off', e) }
  };

  return { hero: startHero, mat: startMat };
};

/* fetch Three.js on demand, once */
let lib = null, kit = null;
const loadLib = () => lib || (lib = new Promise((ok, no) => {
  const add = (src, next) => { const s = document.createElement('script'); s.src = src; s.onload = next; s.onerror = () => no(new Error('cannot load ' + src)); document.head.appendChild(s) };
  add('vendor/three.min.js', () => add('vendor/RoomEnvironment.js', () => ok(window.THREE)));
}));
const run3D = which => loadLib().then(T => { kit = kit || makeKit(T); kit[which]() });

if (hasGL) {
  const light = matchMedia('(max-width: 860px), (pointer: coarse)').matches || !!(navigator.connection && navigator.connection.saveData);
  const stages = [['#heroStage', 'hero'], ['#xsec3d', 'mat']];
  if (!light) {
    const idle = window.requestIdleCallback || (f => setTimeout(f, 200));
    idle(() => {
      run3D('hero').catch(e => console.warn('3D off', e));
      const me = $('#xsec3d');
      if (me) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); run3D('mat').catch(e => console.warn('3D off', e)) } }, { rootMargin: '600px 0px' }); io.observe(me) }
    }, { timeout: 1500 });
  } else {
    stages.forEach(([sel, which]) => {
      const el = $(sel); if (!el) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'go3d'; b.dataset.i = 'go3d'; b.textContent = T_('go3d', 'Lihat dalam 3D');
      b.addEventListener('click', () => {
        b.disabled = true; b.dataset.i = 'go3dLoading'; b.textContent = T_('go3dLoading', 'Memuatkan 3D…');
        run3D(which).then(() => b.remove()).catch(() => { b.dataset.i = 'go3dFail'; b.textContent = T_('go3dFail', '3D tidak dapat dimuat') });
      });
      el.appendChild(b);
    });
  }
}

/* ---------- scroll motion ---------- */
if (animate && ST) {
  /* services: vertical scroll drives the rail sideways on large screens */
  const mm = G.matchMedia();
  mm.add('(min-width: 900px) and (min-height: 760px)', () => {
    const sec = $('#servis'), rail = $('#rail'), track = rail.querySelector('.track');
    sec.classList.add('pinmode');
    const dist = () => Math.max(0, track.scrollWidth - rail.clientWidth);
    const tw = G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top 68px', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true } });
    return () => { sec.classList.remove('pinmode'); tw.scrollTrigger && tw.scrollTrigger.kill(); G.set(track, { x: 0 }) };
  });

  /* marquee speeds up with scroll velocity */
  const ma = $('#marq')?.getAnimations?.()[0];
  if (ma) { let boost = 0; ST.create({ onUpdate: s => { boost = Math.min(Math.abs(s.getVelocity()) / 250, 7) } }); G.ticker.add(() => { boost *= .92; ma.playbackRate = 1 + boost }) }

  /* why: count the warranty years */
  $$('.cnt').forEach(el => { const to = +el.textContent, o = { n: 0 }; G.to(o, { n: to, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, onUpdate: () => el.textContent = Math.round(o.n) }) });

  /* map: coast draws in with scroll, states light up one by one */
  const edge = $('#map .edge');
  if (edge) {
    G.fromTo(edge, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '#map', start: 'top 85%', end: 'center 45%', scrub: .5 } });
    G.from('#map .dot', { attr: { r: 0 }, duration: .45, ease: 'back.out(3)', stagger: .07, scrollTrigger: { trigger: '#map', start: 'top 65%', once: true } });
  }

  addEventListener('load', () => ST.refresh());
}
}
