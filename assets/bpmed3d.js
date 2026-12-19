/* Interactive 3D model of one BPMED cell (research page).
   three.js comes from the page's import map. If WebGL or the module fails,
   the <html> "has-gl" class is removed and the SVG diagram shows instead. */
const doc = document.documentElement;
const NL = (doc.lang || '').toLowerCase().startsWith('nl');
const S = NL ? {
  stages: [
    { k: 'Overzicht' },
    { k: 'Watersplitsing', n: 'Bipolair membraan', t: 'Water splitst in H⁺ en OH⁻',
      d: 'Een bipolair membraan is een anionwisselende laag (oranje, naar de anode) die vastzit aan een kationwisselende laag (turquoise, naar de kathode). In het elektrisch veld splitst water op de grens tussen die twee lagen. H⁺ gaat richting de kathode en OH⁻ richting de anode, dus elk bipolair membraan maakt aan de ene kant zuur en aan de andere kant base.',
      f: [['Reactie', 'H₂O → H⁺ + OH⁻'], ['Turquoise kant', 'H⁺ eruit, naar het zuur'], ['Oranje kant', 'OH⁻ eruit, naar de base']] },
    { k: 'Ammonium', n: 'Kationwisselend membraan', t: 'Ammonium gaat naar de base',
      d: 'Het CEM heeft vaste negatieve ladingen, dus alleen kationen kunnen erdoor. NH₄⁺ in de voeding beweegt naar de kathode, gaat door het CEM en komt in het basecompartiment. Sulfaat en hydroxide worden tegengehouden.',
      f: [['Laat door', 'NH₄⁺ (kationen)'], ['Houdt tegen', 'SO₄²⁻, OH⁻ (anionen)'], ['Gaat van', 'voeding naar base']] },
    { k: 'Sulfaat', n: 'Anionwisselend membraan', t: 'Sulfaat gaat naar het zuur',
      d: 'Het AEM heeft vaste positieve ladingen, dus alleen anionen kunnen erdoor. SO₄²⁻ beweegt naar de anode, komt in het zuurcompartiment en vormt daar met H⁺ uit het bipolaire membraan zwavelzuur, dat terug kan naar de luchtwasser.',
      f: [['Laat door', 'SO₄²⁻ (anionen)'], ['Houdt tegen', 'H⁺, NH₄⁺ (kationen)'], ['Vormt', '2H⁺ + SO₄²⁻ → H₂SO₄']] },
    { k: 'Ammoniak', n: 'Basecompartiment', t: 'Ammonium wordt ammoniak',
      d: 'In het basecompartiment komt NH₄⁺ het OH⁻ uit het bipolaire membraan tegen. Bij deze hoge pH wordt ammonium opgelost ammoniak (NH₃), dat je daarna kunt strippen en terugwinnen. Zuur en base komen allebei uit water, dus er worden geen chemicaliën gedoseerd.',
      f: [['Reactie', 'NH₄⁺ + OH⁻ → NH₃ + H₂O'], ['Product', 'NH₃ om terug te winnen'], ['Chemicaliën gedoseerd', 'geen']] },
    { k: 'Elektroden', n: 'Anode en kathode', t: 'De elektroden sluiten de stroomkring',
      d: 'Een gelijkstroombron stuurt één stroom door de hele stack. Aan de anode wordt OH⁻ geoxideerd tot zuurstof, aan de kathode wordt H⁺ gereduceerd tot waterstof. Er ontstaan twee H₂-belletjes per O₂, omdat elk O₂ vier elektronen afgeeft en elk H₂ er twee opneemt.',
      f: [['Anode (+)', '4OH⁻ → O₂ + 2H₂O + 4e⁻'], ['Kathode (−)', '2H⁺ + 2e⁻ → H₂'], ['Gasverhouding', 'H₂ : O₂ = 2 : 1']] }
  ],
  anode: 'Anode', cathode: 'Kathode', bpm: 'Bipolair membraan', acid: 'Zuur', feed: 'Voeding', base: 'Base',
  passes: 'gaat erdoor', recovery: 'NH₃ → terugwinning', scrubber: 'H₂SO₄ → luchtwasser', dc: 'Gelijkstroombron', eflow: 'stroom',
  pause: 'Rondleiding pauzeren', play: 'Rondleiding afspelen',
  cur: ['Lage stroom', 'Gemiddelde stroom', 'Hoge stroom', 'Zeer hoge stroom'],
  batch: 'Batch', moved: '% van het NH₄⁺ verplaatst', done: 'Batch klaar', refill: 'Voeding wordt bijgevuld',
  lost: 'Het 3D-beeld is gepauzeerd. Laad de pagina opnieuw om het te herstarten.',
  nogl: 'Het 3D-model heeft WebGL nodig, maar dat staat uit in deze browser.'
} : {
  stages: [
    { k: 'Overview' },
    { k: 'Water splitting', n: 'Bipolar membrane', t: 'Water splits into H⁺ and OH⁻',
      d: 'A bipolar membrane is an anion-exchange layer (orange, facing the anode) laminated to a cation-exchange layer (teal, facing the cathode). In the electric field, water splits at the junction between them. H⁺ leaves towards the cathode and OH⁻ towards the anode, so each bipolar membrane makes acid on one side and base on the other.',
      f: [['Reaction', 'H₂O → H⁺ + OH⁻'], ['Teal side', 'H⁺ out, into the acid'], ['Orange side', 'OH⁻ out, into the base']] },
    { k: 'Ammonium', n: 'Cation-exchange membrane', t: 'Ammonium crosses into the base',
      d: 'The CEM carries fixed negative charges, so only cations get through. NH₄⁺ in the feed moves towards the cathode, passes the CEM and enters the base compartment. Sulphate and hydroxide are held back.',
      f: [['Lets through', 'NH₄⁺ (cations)'], ['Holds back', 'SO₄²⁻, OH⁻ (anions)'], ['Moves from', 'feed to base']] },
    { k: 'Sulphate', n: 'Anion-exchange membrane', t: 'Sulphate crosses into the acid',
      d: 'The AEM carries fixed positive charges, so only anions get through. SO₄²⁻ moves towards the anode into the acid compartment and pairs with H⁺ from the bipolar membrane: sulphuric acid that can go back to the scrubber.',
      f: [['Lets through', 'SO₄²⁻ (anions)'], ['Holds back', 'H⁺, NH₄⁺ (cations)'], ['Forms', '2H⁺ + SO₄²⁻ → H₂SO₄']] },
    { k: 'Ammonia', n: 'Base compartment', t: 'Ammonium becomes ammonia',
      d: 'In the base compartment NH₄⁺ meets OH⁻ from the bipolar membrane. At this high pH, ammonium turns into dissolved ammonia (NH₃), which can then be stripped out and recovered. Acid and base both come from water, so no chemicals are dosed.',
      f: [['Reaction', 'NH₄⁺ + OH⁻ → NH₃ + H₂O'], ['Product', 'NH₃ for recovery'], ['Chemicals dosed', 'none']] },
    { k: 'Electrodes', n: 'Anode and cathode', t: 'The electrodes close the circuit',
      d: 'A DC supply drives one current through the whole stack. At the anode, OH⁻ is oxidised to oxygen; at the cathode, H⁺ is reduced to hydrogen. There are two H₂ bubbles for every O₂, because each O₂ releases four electrons and each H₂ takes two.',
      f: [['Anode (+)', '4OH⁻ → O₂ + 2H₂O + 4e⁻'], ['Cathode (−)', '2H⁺ + 2e⁻ → H₂'], ['Gas ratio', 'H₂ : O₂ = 2 : 1']] }
  ],
  anode: 'Anode', cathode: 'Cathode', bpm: 'Bipolar membrane', acid: 'Acid', feed: 'Feed', base: 'Base',
  passes: 'passes', recovery: 'NH₃ → recovery', scrubber: 'H₂SO₄ → scrubber', dc: 'DC supply', eflow: 'flow',
  pause: 'Pause tour', play: 'Play tour',
  cur: ['Low current', 'Medium current', 'High current', 'Very high current'],
  batch: 'Batch', moved: '% of NH₄⁺ moved', done: 'Batch complete', refill: 'Refilling the feed',
  lost: 'The 3D view paused. Reload the page to restart it.',
  nogl: 'The 3D model needs WebGL, which this browser has switched off.'
};
const noGL = () => {
  doc.classList.remove('has-gl');
  const l = document.getElementById('bx-load');
  if (l) { l.textContent = S.nogl; l.classList.remove('bx-gone'); }
};

function run(THREE, EffectComposer, RenderPass, UnrealBloomPass, OutputPass, RoomEnvironment, RoundedBoxGeometry) {
  const $ = id => document.getElementById(id);
  const box = $('bx-cv'), cv = $('bx-c'), loadEl = $('bx-load'), lbsEl = $('bx-lbs');
  if (!box || !cv) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nv = navigator, LOW = innerWidth <= 820 && ((nv.deviceMemory && nv.deviceMemory <= 3) || (nv.hardwareConcurrency && nv.hardwareConcurrency <= 4) || (nv.connection && nv.connection.saveData));
  let reduce = RM || !!LOW;
  const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const R = Math.random, D2R = Math.PI / 180, ease = t => 1 - Math.pow(1 - t, 3);
  const fmt = n => n.toLocaleString('en-GB');

  /* ---------------- renderer ---------------- */
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: innerWidth > 820, powerPreference: innerWidth > 820 ? 'high-performance' : 'default' }); }
  catch (e) { noGL(); return; }
  let mob = innerWidth <= 820;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !mob; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x000000);
  scene.fog = new THREE.FogExp2(0x000000, .03);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(renderer), .04).texture;
  const camera = new THREE.PerspectiveCamera(30, 2, .3, 400);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 256), .75, .5, .9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight(0xa8cfff, 0x080808, .45));
  const key = new THREE.DirectionalLight(0xeef4ff, 1.35); key.position.set(-9, 17, 12);
  key.castShadow = !mob; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -20, right: 20, top: 14, bottom: -14, near: 1, far: 60 }); key.shadow.bias = -.0004; key.shadow.normalBias = .03;
  scene.add(key);
  const rimL = new THREE.DirectionalLight(0x5ea8ff, 1.1); rimL.position.set(12, 7, -14); scene.add(rimL);
  const warm = new THREE.PointLight(0xff6b81, 5, 12, 1.8); scene.add(warm);
  const cool = new THREE.PointLight(0x4da3ff, 5, 12, 1.8); scene.add(cool);

  /* ---------------- colours + textures ---------------- */
  const C = h => new THREE.Color(h);
  const COL = { aem: 0xff9a3c, cem: 0x22d8bd, acid: 0xff5c7a, feed: 0xc99a62, base: 0x4da3ff, rinseA: 0x8f9bb3, rinseC: 0x8f9bb3, anode: 0xff5c7a, cathode: 0x4da3ff };
  function canvasTex(w, h, draw, srgb = true) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const weave = canvasTex(128, 128, (g) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(0,0,0,.13)'; g.lineWidth = 2;
    for (let i = 0; i < 128; i += 8) { g.beginPath(); g.moveTo(i + 1, 0); g.lineTo(i + 1, 128); g.stroke(); g.beginPath(); g.moveTo(0, i + 1); g.lineTo(128, i + 1); g.stroke(); }
  });
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping; weave.repeat.set(6, 6);
  const meshA = canvasTex(128, 128, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#fff'; g.lineWidth = 7;
    for (let i = -128; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i, 128); g.lineTo(i + 128, 0); g.stroke(); }
  }, false);
  meshA.wrapS = meshA.wrapT = THREE.RepeatWrapping; meshA.repeat.set(7, 7);
  const radial = (stops) => canvasTex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach(([o, c]) => gr.addColorStop(o, c)); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
  const poolTex = radial([[0, 'rgba(70,200,230,.55)'], [.45, 'rgba(40,120,200,.16)'], [1, 'rgba(0,0,0,0)']]);
  const shadowTex = radial([[0, 'rgba(0,0,0,.9)'], [.55, 'rgba(0,0,0,.5)'], [1, 'rgba(0,0,0,0)']]);

  const M = {
    floor: new THREE.MeshStandardMaterial({ color: 0x06080b, roughness: .5, metalness: .55, envMapIntensity: .3 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x1d232b, roughness: .36, metalness: .25, envMapIntensity: .95 }),
    gasket: new THREE.MeshStandardMaterial({ color: 0x0e1115, roughness: .6, metalness: .15, envMapIntensity: .6 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x9aa3ae, roughness: .4, metalness: 1, envMapIntensity: .5 }),
    foot: new THREE.MeshStandardMaterial({ color: 0x2b323b, roughness: .45, metalness: .7, envMapIntensity: .7 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xd9905e, roughness: .28, metalness: 1, envMapIntensity: 1 }),
    red: new THREE.MeshStandardMaterial({ color: 0xff4d6d, roughness: .4, metalness: .2, emissive: C(0xff4d6d), emissiveIntensity: .5 }),
    blue: new THREE.MeshStandardMaterial({ color: 0x3d9bff, roughness: .4, metalness: .2, emissive: C(0x3d9bff), emissiveIntensity: .5 }),
    anode: new THREE.MeshStandardMaterial({ color: 0x8e8a98, roughness: .34, metalness: 1, alphaMap: meshA, alphaTest: .5, side: THREE.DoubleSide, emissive: C(COL.anode), emissiveIntensity: .14, envMapIntensity: 1 }),
    cathode: new THREE.MeshStandardMaterial({ color: 0xd3dbe4, roughness: .22, metalness: 1, alphaMap: meshA, alphaTest: .5, side: THREE.DoubleSide, emissive: C(COL.cathode), emissiveIntensity: .1, envMapIntensity: 1 }),
    pick: new THREE.MeshBasicMaterial({ visible: false })
  };
  Object.values(M).forEach(m => { m.userData.shared = true; });

  const NOISE = `
    float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
    float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
    float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(1.7,9.2); a*=.5; } return s; }`;
  /* liquid in a compartment: faint tint, upward flow streaks, bright edges */
  let liquids = [];
  function liquidMat(hex, k) {
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uT: { value: 0 }, uC: { value: C(hex) }, uK: { value: k } },
      vertexShader: `varying vec3 vW; varying vec3 vN; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: NOISE + `
        uniform float uT, uK; uniform vec3 uC; varying vec3 vW; varying vec3 vN;
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          float n = fbm(vec2(vW.z*1.1 + vW.x*.7, vW.y*.55 - uT*.32));
          float s = smoothstep(.52,.86, fbm(vec2(vW.z*2.4 - vW.x*.5, vW.y*.95 - uT*.55)));
          float fr = pow(1. - abs(dot(normalize(vN), V)), 2.4);
          vec3 col = uC*(.03 + .065*n + .13*s + .07*fr)*uK;
          gl_FragColor = vec4(col, 1.);
        }`
    });
    m.userData.k0 = k; liquids.push(m); return m;
  }
  /* glowing tube with travelling pulses (cables, loops) */
  let pipes = [];
  function pipeMat(hex, speed, gap, k = 1) {
    const m = new THREE.ShaderMaterial({
      uniforms: { uC: { value: C(hex) }, uLen: { value: 10 }, uGap: { value: gap }, uSp: { value: speed }, uK: { value: k }, uOff: { value: 0 } },
      vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uLen, uGap, uK, uOff; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main(){
          float x = vUv.x*uLen; float p = fract((x - uOff)/uGap);
          float pulse = exp(-pow((p-.5)*7., 2.));
          float rimL = pow(1. - abs(dot(vN, vV)), 2.);
          gl_FragColor = vec4(uC*(.14 + .35*rimL) + uC*pulse*2.2*uK, 1.);
        }`
    });
    pipes.push(m); return m;
  }

  /* ---------------- floor ---------------- */
  const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 72), M.floor);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  /* ---------------- geometry of the cell ---------------- */
  const H0 = .95, HH = 4.8, H1 = H0 + HH, YC = (H0 + H1) / 2, DD = 4.4, Z0 = -DD / 2, Z1 = DD / 2, EP = .55;
  let L = null, stackG = null, parts = [], rodG = null, extras = [], picks = [], rims = [], memMats = [];
  function layout(N) {
    const wc = N === 1 ? 2.4 : 1.55, wr = N === 1 ? 1 : .8;
    const it = [{ k: 'el', s: 'anode', w: .08 }, { k: 'comp', s: 'rinseA', w: wr, u: 0 }];
    for (let u = 0; u < N; u++) it.push({ k: 'mem', s: 'bpm', w: .14, u }, { k: 'comp', s: 'acid', w: wc, u }, { k: 'mem', s: 'aem', w: .08, u }, { k: 'comp', s: 'feed', w: wc, u }, { k: 'mem', s: 'cem', w: .08, u }, { k: 'comp', s: 'base', w: wc, u });
    it.push({ k: 'mem', s: 'bpm', w: .14, u: N }, { k: 'comp', s: 'rinseC', w: wr, u: N - 1 }, { k: 'el', s: 'cathode', w: .08 });
    const total = it.reduce((a, b) => a + b.w, 0);
    let x = -total / 2;
    it.forEach((o, i) => { o.x0 = x; o.x1 = x + o.w; o.x = x + o.w / 2; x += o.w; o.L = it[i - 1]; o.R = it[i + 1]; });
    const comps = it.filter(o => o.k === 'comp'), mems = it.filter(o => o.k === 'mem'), els = it.filter(o => o.k === 'el');
    comps.forEach((c, i) => { c.i = i; });
    const u = Math.floor(N / 2);
    const f = { bpm: mems.find(m => m.s === 'bpm' && m.u === u), bpmR: mems.find(m => m.s === 'bpm' && m.u === u + 1), aem: mems.find(m => m.s === 'aem' && m.u === u), cem: mems.find(m => m.s === 'cem' && m.u === u), acid: comps.find(c => c.s === 'acid' && c.u === u), feed: comps.find(c => c.s === 'feed' && c.u === u), base: comps.find(c => c.s === 'base' && c.u === u) };
    return { N, it, comps, mems, els, total, wc, u, f };
  }
  const ST_OF = { bpm: 1, cem: 2, aem: 3, base: 4, acid: 3, feed: 2, rinseA: 5, rinseC: 5, anode: 5, cathode: 5 };
  function disposeTree(g) {
    g.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (!m.userData.shared) m.dispose(); });
    });
  }
  function rimLine(g, pts, hex, st, k = 1.2, closed = false) {
    const m = new THREE.LineBasicMaterial({ color: C(hex).multiplyScalar(k), transparent: true, opacity: .9 });
    m.userData.base = C(hex).multiplyScalar(k); m.userData.st = st; m.userData.k = 1;
    const geo = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(...p)));
    const l = closed ? new THREE.LineLoop(geo, m) : new THREE.Line(geo, m); g.add(l); rims.push(m); return l;
  }
  const yzRect = (x, e) => [[x, H0 - e, Z0 - e], [x, H1 + e, Z0 - e], [x, H1 + e, Z1 + e], [x, H0 - e, Z1 + e]];
  function addPick(g, geo, y, st) { const m = new THREE.Mesh(geo, M.pick); m.position.y = y; m.userData.st = st; g.add(m); picks.push(m); }
  function memMat(hex, op) {
    const m = new THREE.MeshStandardMaterial({ color: C(hex).multiplyScalar(.55), map: weave, roughness: .62, metalness: 0, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, emissive: C(hex), emissiveIntensity: .26, envMapIntensity: .18 });
    return m;
  }
  function build(N) {
    if (stackG) { scene.remove(stackG); disposeTree(stackG); }
    L = layout(N);
    stackG = new THREE.Group(); scene.add(stackG);
    parts = []; extras = []; picks = []; rims = []; memMats = []; liquids = []; pipes = [];
    const maxX = L.total / 2 + EP;
    const part = x0 => { const g = new THREE.Group(); g.position.x = x0; g.userData.x0 = x0; g.userData.o = Math.abs(x0) / maxX; stackG.add(g); parts.push(g); return g; };
    const gasket = (g, t) => {
      [[t, .17, DD + .34, 0, H1 + .085, 0], [t, .17, DD + .34, 0, H0 - .085, 0], [t, HH, .17, 0, YC, Z1 + .085], [t, HH, .17, 0, YC, Z0 - .085]].forEach(([w, h, d, x, y, z]) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M.gasket); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b);
      });
    };
    /* membranes */
    L.mems.forEach(m => {
      const g = part(m.x), st = ST_OF[m.s];
      const sheet = (x, w, hex, op) => {
        const mt = memMat(hex, op); const s = new THREE.Mesh(new THREE.BoxGeometry(w, HH, DD), mt); s.position.set(x, YC, 0); s.renderOrder = 2; g.add(s);
        memMats.push({ m: mt, st, op, em: .26 });
      };
      if (m.s === 'bpm') {
        sheet(-m.w / 4, m.w / 2 - .004, COL.aem, .42); sheet(m.w / 4, m.w / 2 - .004, COL.cem, .42);
        const jm = new THREE.MeshBasicMaterial({ color: C(0xd9d2ff), transparent: true, opacity: .04, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        const j = new THREE.Mesh(new THREE.PlaneGeometry(DD - .06, HH - .06), jm); j.rotation.y = Math.PI / 2; j.position.y = YC; j.renderOrder = 3; g.add(j);
        m.jm = jm; m.jp = 0;
        rimLine(g, yzRect(-m.w / 2 - .012, .17), COL.aem, st, 1.25, true); rimLine(g, yzRect(m.w / 2 + .012, .17), COL.cem, st, 1.25, true);
      } else {
        const hex = m.s === 'aem' ? COL.aem : COL.cem; sheet(0, m.w, hex, .36);
        rimLine(g, yzRect(m.w / 2 + .012, .17), hex, st, 1.25, true); rimLine(g, yzRect(-m.w / 2 - .012, .17), hex, st, 1.25, true);
      }
      gasket(g, m.w + .05);
      addPick(g, new THREE.BoxGeometry(.5, HH + .5, DD + .5), YC, st);
    });
    /* compartments */
    L.comps.forEach(c => {
      const g = part(c.x), st = ST_OF[c.s], hex = COL[c.s], rin = c.s.startsWith('rinse');
      const lm = liquidMat(hex, rin ? .55 : 1); lm.userData.st = st; c.lm = lm;
      const v = new THREE.Mesh(new THREE.BoxGeometry(c.w - .012, HH, DD), lm); v.position.y = YC; v.renderOrder = 1; g.add(v);
      const hw = c.w / 2 - .02, e = .17;
      rimLine(g, [[-hw, H1 + e, Z1 + e], [hw, H1 + e, Z1 + e]], hex, st, rin ? .55 : .95);
      rimLine(g, [[-hw, H1 + e, Z0 - e], [hw, H1 + e, Z0 - e]], hex, st, rin ? .4 : .7);
      rimLine(g, [[-hw, H0 - e, Z1 + e], [hw, H0 - e, Z1 + e]], hex, st, rin ? .4 : .7);
      addPick(g, new THREE.BoxGeometry(c.w, HH, DD), YC, st);
    });
    /* electrodes with copper lugs */
    L.els.forEach(e => {
      const g = part(e.x), A = e.s === 'anode';
      const p = new THREE.Mesh(new THREE.BoxGeometry(e.w, HH - .1, DD - .1), A ? M.anode : M.cathode); p.position.y = YC; p.castShadow = true; g.add(p);
      const lug = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.05, .46), M.copper); lug.position.y = H1 + .45; lug.castShadow = true; g.add(lug);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .12, 18), A ? M.red : M.blue); cap.position.y = H1 + 1.0; g.add(cap);
      rimLine(g, yzRect(0, .03), A ? COL.anode : COL.cathode, 5, 1.4, true);
      addPick(g, new THREE.BoxGeometry(.6, HH + .6, DD + .6), YC, 5);
    });
    /* end plates, feet, nuts */
    const rodYZ = [[H0 - .32, Z0 - .32], [H0 - .32, Z1 + .32], [H1 + .32, Z0 - .32], [H1 + .32, Z1 + .32]];
    [-1, 1].forEach(sg => {
      const x0 = sg < 0 ? L.it[0].x0 - EP / 2 : L.it[L.it.length - 1].x1 + EP / 2;
      const g = part(x0);
      const p = new THREE.Mesh(new RoundedBoxGeometry(EP, HH + 1.1, DD + 1.1, 4, .1), M.plate); p.position.y = YC; p.castShadow = true; p.receiveShadow = true; g.add(p);
      const f = new THREE.Mesh(new RoundedBoxGeometry(EP + .5, .4, DD + 1.8, 3, .06), M.foot); f.position.y = .2; f.castShadow = true; f.receiveShadow = true; g.add(f);
      rodYZ.forEach(([y, z]) => {
        const n = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .14, 6), M.steel); n.rotation.z = Math.PI / 2; n.position.set(sg * (EP / 2 + .07), y, z); n.castShadow = true; g.add(n);
        const w = new THREE.Mesh(new THREE.CylinderGeometry(.21, .21, .03, 24), M.steel); w.rotation.z = Math.PI / 2; w.position.set(sg * (EP / 2 + .015), y, z); g.add(w);
      });
      // inlet / outlet flanges on the outer face
      [[H0 + .7, Z1 - .9], [H1 - .7, Z0 + .9]].forEach(([y, z]) => {
        const fl = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .16, 24), M.steel); fl.rotation.z = Math.PI / 2; fl.position.set(sg * (EP / 2 + .08), y, z); g.add(fl);
      });
    });
    /* tie rods (stretch with the explode animation) */
    rodG = new THREE.Group(); stackG.add(rodG);
    const rodLen = L.total + EP * 2 + .5;
    rodYZ.forEach(([y, z]) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.065, .065, rodLen, 14), M.steel); r.rotation.z = Math.PI / 2; r.position.set(0, y, z); r.castShadow = true; rodG.add(r); });
    /* soft contact shadow + light pool on the floor */
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(L.total + EP * 2 + 3, DD + 4), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: .9 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = .006; stackG.add(sh);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(L.total + 10, DD + 12), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .5 }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = .012; stackG.add(pool);

    /* DC supply + cables + recirculation loops (appear after assembly) */
    const xa = L.els[0].x, xc = L.els[1].x, yl = H1 + 1.0, sy = H1 + 1.75;
    const sup = new THREE.Group(); sup.position.set(0, sy, 0); stackG.add(sup); extras.push(sup);
    const body = new THREE.Mesh(new RoundedBoxGeometry(1.9, .66, .95, 4, .09), M.plate); body.castShadow = true; sup.add(body);
    const disp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .44), new THREE.MeshBasicMaterial({ map: dcTex, toneMapped: false })); disp.position.z = .478; sup.add(disp);
    [[-1, M.red], [1, M.blue]].forEach(([s, m]) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .16, 16), m); t.rotation.z = Math.PI / 2; t.position.set(s * 1.0, 0, 0); sup.add(t); });
    const tube = (pts, mat, r) => { const cu = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))); const m = new THREE.Mesh(new THREE.TubeGeometry(cu, 64, r, 8), mat); mat.uniforms.uLen.value = cu.getLength(); stackG.add(m); extras.push(m); return m; };
    tube([[xa, yl, 0], [xa, yl + .45, 0], [xa * .55, sy + .15, 0], [-1.08, sy, 0]], pipeMat(0xffd27a, 1.6, .9, 1.1), .045);
    tube([[1.08, sy, 0], [xc * .55, sy + .15, 0], [xc, yl + .45, 0], [xc, yl, 0]], pipeMat(0xffd27a, 1.6, .9, 1.1), .045);
    L.comps.forEach(c => {
      if (c.s === 'rinseA' || c.s === 'rinseC') return;
      tube([[c.x, H1 + .01, -1.15], [c.x, H1 + .5, -1.15], [c.x, H1 + .78, -1.6], [c.x, H1 + .78, -3.1], [c.x, H1 + .3, -3.55], [c.x, .35, -3.62]], pipeMat(COL[c.s], .9, 1.2, .75), .075);
    });
    warm.position.set(xa - 1.6, YC + 1.2, 2.4); cool.position.set(xc + 1.6, YC + 1.2, 2.4);
    applyAsm();
    mkLabels();
  }

  /* DC display (redrawn when the dial moves) */
  const dcCan = document.createElement('canvas'); dcCan.width = 320; dcCan.height = 92;
  const dcTex = new THREE.CanvasTexture(dcCan); dcTex.colorSpace = THREE.SRGBColorSpace;
  function drawDC() {
    const g = dcCan.getContext('2d');
    g.fillStyle = '#03060a'; g.fillRect(0, 0, 320, 92);
    g.fillStyle = 'rgba(255,255,255,.62)'; g.font = '600 22px Inter, -apple-system, system-ui, sans-serif'; g.fillText('DC', 18, 40);
    g.fillStyle = 'rgba(255,255,255,.38)'; g.font = '600 13px Inter, -apple-system, system-ui, sans-serif'; g.fillText('CURRENT', 18, 66);
    const n = 12, on = Math.max(1, Math.round(dialV * n));
    for (let i = 0; i < n; i++) {
      const x = 106 + i * 17;
      g.fillStyle = i < on ? (i >= 9 ? '#ffb547' : '#5ee7ff') : 'rgba(255,255,255,.08)';
      g.fillRect(x, 26 + (n - i) * 1.4, 11, 44 - (n - i) * 1.4);
    }
    dcTex.needsUpdate = true;
  }

  /* assembly: parts fly in along the stack axis when the section first appears */
  let asmS = 0, asmT = 0, asmAuto = 0, asmDone = false;
  function applyAsm() {
    parts.forEach(g => { const e = ease(clamp(asmS * 1.35 - .35 * g.userData.o, 0, 1)); g.position.x = g.userData.x0 * (1 + 1.5 * (1 - e)); });
    if (rodG) rodG.scale.x = 1 + 1.5 * (1 - ease(clamp(asmS * 1.35 - .35, 0, 1)));
    extras.forEach(m => { m.visible = asmS > .985; });
  }

  /* ---------------- ions ---------------- */
  const TY = [
    { c: 0xb48cff, s: .17, q: 1, mob: 1, k: 0, i: 1.25, f: 'NH₄⁺', css: '#c9adff' },     // 0 ammonium
    { c: 0xffc53d, s: .21, q: -1, mob: .9, k: 0, i: 1.15, f: 'SO₄²⁻', css: '#ffd36b' },  // 1 sulphate
    { c: 0xff4d6d, s: .12, q: 1, mob: 1.9, k: 0, i: 1.5, f: 'H⁺', css: '#ff8fa3' },      // 2 proton
    { c: 0x3d9bff, s: .14, q: -1, mob: 1.45, k: 0, i: 1.5, f: 'OH⁻', css: '#8cc2ff' },  // 3 hydroxide
    { c: 0xe6f7ff, s: .15, q: 0, mob: 0, k: 0, i: .7, f: 'NH₃', css: '#ffffff' },        // 4 ammonia
    { c: 0xdfefff, s: .22, q: 0, mob: 0, k: 1, i: 1.1, f: 'O₂', css: '#ffffff' },        // 5 oxygen bubble
    { c: 0xdfefff, s: .15, q: 0, mob: 0, k: 1, i: 1.1, f: 'H₂', css: '#ffffff' },        // 6 hydrogen bubble
    { c: 0xffffff, s: .5, q: 0, mob: 0, k: 2, i: 1.2, f: '' },                           // 7 spark
    { c: 0xff4d6d, s: .1, q: 0, mob: 0, k: 0, i: 1.5, f: '' },                           // 8 surface H⁺ flash
    { c: 0x3d9bff, s: .1, q: 0, mob: 0, k: 0, i: 1.5, f: '' }                            // 9 surface OH⁻ flash
  ];
  TY.forEach(t => { t.col = C(t.c).multiplyScalar(t.i); });
  const MAX = mob ? 950 : 1600;
  const T = new Int8Array(MAX).fill(-1), CI = new Int16Array(MAX);
  const X = new Float32Array(MAX), Y = new Float32Array(MAX), Z = new Float32Array(MAX), VX = new Float32Array(MAX), VY = new Float32Array(MAX), VZ = new Float32Array(MAX);
  const MG = new Float32Array(MAX), RT = new Float32Array(MAX), AG = new Float32Array(MAX), LF = new Float32Array(MAX), SZ = new Float32Array(MAX), PH = new Float32Array(MAX);
  let free = [];
  const pPos = new Float32Array(MAX * 3), pCol = new Float32Array(MAX * 3), pS = new Float32Array(MAX), pA = new Float32Array(MAX), pK = new Float32Array(MAX);
  const pGeo = new THREE.BufferGeometry();
  const attr = (a, n) => new THREE.BufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage);
  pGeo.setAttribute('position', attr(pPos, 3)); pGeo.setAttribute('aC', attr(pCol, 3)); pGeo.setAttribute('aS', attr(pS, 1)); pGeo.setAttribute('aA', attr(pA, 1)); pGeo.setAttribute('aK', attr(pK, 1));
  const pMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uScale: { value: 600 }, uFade: { value: 0 } },
    vertexShader: `attribute float aS; attribute float aA; attribute float aK; attribute vec3 aC;
      uniform float uScale; uniform float uFade; varying vec3 vC; varying float vA; varying float vK;
      void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv;
        gl_PointSize = max(1.5, aS*uScale/max(.5, -mv.z)); vC = aC; vA = aA*uFade; vK = aK; }`,
    fragmentShader: `varying vec3 vC; varying float vA; varying float vK;
      void main(){
        vec2 p = gl_PointCoord*2. - 1.; float d = length(p);
        if (d > 1. || vA < .003) discard;
        vec3 col;
        if (vK < .5) { float core = exp(-d*d*10.); float halo = (1. - d); halo *= halo; col = vC*(core*1.25 + halo*.5) + vec3(core*core*.08); }
        else if (vK < 1.5) { float ring = smoothstep(.58, .8, d)*smoothstep(1., .86, d); vec2 q = p - vec2(-.32, -.32); float hi = exp(-dot(q, q)*28.); col = vC*(ring*.85 + hi*1.1 + .05); }
        else { float s = exp(-d*d*3.5); col = vC*s*(1. - d); }
        gl_FragColor = vec4(col*vA, 1.);
      }`
  });
  const points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; points.renderOrder = 6; scene.add(points);

  const tr = { i: -1, idle: 0, cool: 0 };
  function alloc(t, c, x, y, z) {
    if (!free.length) return -1;
    const i = free.pop(); T[i] = t; CI[i] = c; X[i] = x; Y[i] = y; Z[i] = z; VX[i] = VY[i] = VZ[i] = 0; MG[i] = 0; RT[i] = 0; AG[i] = 0; LF[i] = 0; SZ[i] = .85 + R() * .3; PH[i] = R() * 6.283;
    return i;
  }
  function kill(i) { if (T[i] < 0) return; T[i] = -1; free.push(i); if (tr.i === i) { tr.i = -1; tr.cool = .5; } }
  function hand(from, to) { if (tr.i === from && to >= 0) { tr.i = to; tr.idle = 0; } }
  function take(i, st) { if (i >= 0 && tr.i < 0 && tr.cool <= 0 && stage === st && asmDone && !reduce) { tr.i = i; tr.idle = 0; } }
  function spark(x, y, z, life = .32, s = 1) { const i = alloc(7, -1, x, y, z); if (i >= 0) { LF[i] = life; SZ[i] = s; } return i; }

  /* batch state + counters */
  let nF = 0, feedLeft = 0, nFeed0 = 1, rate0 = 8, batch = 1, bState = 'run', bT = 0, fadeK = 1, tickN = 0, tickAcc = 0, wasteAcc = 0, oxN = 0;
  const cnt = { split: 0, nh3: 0, acid: 0, h2: 0, o2: 0 };
  let dialV = .35, I = 1, Ilim = 2.5, Ieff = 1;
  function resetIons() {
    free = []; for (let i = MAX - 1; i >= 0; i--) { T[i] = -1; free.push(i); }
    tr.i = -1;
    nF = L.N === 1 ? (mob ? 130 : 240) : (mob ? 56 : 110);
    rate0 = (L.N === 1 ? 8 : 3.6) * (mob ? .55 : 1);
    nFeed0 = 0;
    L.comps.forEach(c => {
      if (c.s !== 'feed') return;
      for (let k = 0; k < nF * 1.5; k++) {
        const i = alloc(k < nF ? 0 : 1, c.i, c.x0 + .12 + R() * (c.w - .24), H0 + R() * HH, Z0 + .15 + R() * (DD - .3));
        if (i >= 0) AG[i] = 5;
      }
      nFeed0 += nF;
    });
    feedLeft = nFeed0; tickN = 0; tickAcc = 0; wasteAcc = 0; oxN = 0;
    for (const k in cnt) cnt[k] = 0;
  }
  function activate(c, t) {
    const s = (R() * MAX) | 0;
    for (let j = 0; j < MAX; j++) {
      const i = (s + j) % MAX;
      if (T[i] !== t || CI[i] !== c.i || MG[i] > 0) continue;
      if (t === 0) { MG[i] = (c.R.x - X[i]) + .15 + R() * L.wc * .55; feedLeft--; }
      else MG[i] = (X[i] - c.L.x) + .15 + R() * L.wc * .65;
      return i;
    }
    return -1;
  }
  function split(m) {
    const y = H0 + .3 + R() * (HH - .6), z = Z0 + .3 + R() * (DD - .6);
    const h = alloc(2, m.R.i, m.x1 + .07, y, z), o = alloc(3, m.L.i, m.x0 - .07, y, z);
    if (h >= 0) MG[h] = m.R.s === 'rinseC' ? 99 : .2 + R() * (L.wc - .5);
    if (o >= 0) MG[o] = m.L.s === 'rinseA' ? 99 : .2 + R() * L.wc * .7;
    spark(m.x, y, z, .28, .7);
    m.jp = Math.min(1.4, m.jp + .4); cnt.split++;
    if (m === L.f.bpm) take(h, 1);
    if (m === L.mems[0]) take(o, 5);
  }
  function tick() {
    tickN++;
    L.comps.forEach(c => {
      if (c.s !== 'feed') return;
      const a = activate(c, 0); if (c === L.f.feed) take(a, 2);
      if (tickN % 2 === 0) { const b = activate(c, 1); if (c === L.f.feed) take(b, 3); }
    });
    L.mems.forEach(m => { if (m.s === 'bpm') split(m); });
  }
  function waste() {
    // past the limiting current, water also splits at the feed-side membrane surfaces
    const feeds = L.comps.filter(c => c.s === 'feed'), c = feeds[(R() * feeds.length) | 0];
    const right = R() < .5, x = right ? c.x1 - .1 : c.x0 + .1, y = H0 + .3 + R() * (HH - .6), z = Z0 + .3 + R() * (DD - .6);
    const a = alloc(8, c.i, x, y, z), b = alloc(9, c.i, x, y + .06, z + .04);
    [a, b].forEach((i, k) => { if (i >= 0) { LF[i] = .5; VX[i] = (right ? -1 : 1) * (k ? .25 : .45); } });
  }
  function atElectrode(i, el) {
    const y = Y[i], z = Z[i];
    if (el.s === 'anode') {
      oxN++;
      if (oxN % 2 === 0 || tr.i === i) { const b = alloc(5, CI[i], el.x1 + .12 + R() * .22, y, z); if (b >= 0) { cnt.o2++; hand(i, b); } }
    } else {
      const b = alloc(6, CI[i], el.x0 - .12 - R() * .22, y, z); if (b >= 0) { cnt.h2++; hand(i, b); }
    }
    kill(i);
  }
  const MGN = .07;
  function boundary(i, dir, c) {
    const t = T[i], q = TY[t].q, nb = dir > 0 ? c.R : c.L;
    if (MG[i] > 0 && q === dir) {
      if (nb.k === 'el') { atElectrode(i, nb); return; }
      if ((nb.s === 'cem' && q > 0) || (nb.s === 'aem' && q < 0)) {
        const nc = dir > 0 ? nb.R : nb.L;
        X[i] = dir > 0 ? nb.x1 + MGN : nb.x0 - MGN; CI[i] = nc.i;
        spark(nb.x, Y[i], Z[i], .3, .8);
        if (nb.s === 'aem') cnt.acid++;
        if (t === 0 && nc.s === 'base') { RT[i] = .25 + R() * .9; if (nc === L.f.base) take(i, 4); }
        return;
      }
      MG[i] = 0;
    }
    X[i] = dir > 0 ? c.x1 - MGN : c.x0 + MGN; VX[i] = -Math.abs(VX[i]) * dir;
  }
  function react(i) {
    // NH4+ + OH- -> NH3 + H2O : the nearest hydroxide in the same compartment is used up
    T[i] = 4; MG[i] = 0; cnt.nh3++; spark(X[i], Y[i], Z[i], .4, 1);
    let best = -1, bd = 1e9;
    for (let j = 0; j < MAX; j++) { if (T[j] !== 3 || CI[j] !== CI[i]) continue; const d = (X[j] - X[i]) ** 2 + (Y[j] - Y[i]) ** 2 + (Z[j] - Z[i]) ** 2; if (d < bd) { bd = d; best = j; } }
    if (best >= 0) { hand(best, i); kill(best); }
  }
  let vMig = 1;
  function stepIons(dt) {
    vMig = 1.15 * (.6 + .4 * I);
    const flow = .28;
    for (let i = 0; i < MAX; i++) {
      const t = T[i]; if (t < 0) continue;
      AG[i] += dt;
      if (t === 7) { if (AG[i] > LF[i]) kill(i); continue; }
      if (t === 8 || t === 9) { X[i] += VX[i] * dt; if (AG[i] > LF[i]) kill(i); continue; }
      const c = L.comps[CI[i]];
      if (t === 5 || t === 6) {
        Y[i] += (.45 + Math.min(1.2, AG[i] * .9)) * dt;
        X[i] = clamp(X[i] + Math.sin(AG[i] * 7 + PH[i]) * .18 * dt, c.x0 + .08, c.x1 - .08);
        Z[i] += Math.cos(AG[i] * 5 + PH[i]) * .12 * dt;
        if (Y[i] > H1 - .05) kill(i);
        continue;
      }
      VX[i] += ((R() - .5) * 6 - VX[i] * 2) * dt; VY[i] += ((R() - .5) * 6 - VY[i] * 2) * dt; VZ[i] += ((R() - .5) * 6 - VZ[i] * 2) * dt;
      let dx = VX[i] * dt * .55;
      const ty = TY[t];
      if (MG[i] > 0 && ty.q) { const v = vMig * ty.mob * dt; dx += ty.q * v; MG[i] -= v; if (MG[i] <= 0) MG[i] = 0; }
      X[i] += dx; Y[i] += (flow + VY[i] * .5) * dt; Z[i] += VZ[i] * dt * .6;
      if (Z[i] < Z0 + .15) { Z[i] = Z0 + .15; VZ[i] = Math.abs(VZ[i]); } else if (Z[i] > Z1 - .15) { Z[i] = Z1 - .15; VZ[i] = -Math.abs(VZ[i]); }
      if (Y[i] > H1) Y[i] -= HH; else if (Y[i] < H0) Y[i] += HH;
      if (X[i] > c.x1 - MGN) boundary(i, 1, c); else if (X[i] < c.x0 + MGN) boundary(i, -1, c);
      if (T[i] === 0 && RT[i] > 0) { RT[i] -= dt; if (RT[i] <= 0) react(i); }
    }
  }
  function runModel(dt) {
    const frac = Math.max(0, feedLeft / nFeed0);
    Ilim = .15 + 2.4 * Math.pow(frac, .8);
    Ieff = Math.min(I, Ilim);
    if (bState === 'run') {
      tickAcc += rate0 * Ieff * dt; while (tickAcc >= 1) { tickAcc -= 1; tick(); }
      wasteAcc += rate0 * Math.max(0, I - Ieff) * dt * .8; while (wasteAcc >= 1) { wasteAcc -= 1; waste(); }
      if (feedLeft <= nFeed0 * .03) { bState = 'done'; bT = 0; }
    } else if (bState === 'done') { bT += dt; if (bT > 3) { bState = 'out'; bT = 0; } }
    else if (bState === 'out') { bT += dt; fadeK = Math.max(0, 1 - bT / .8); if (bT > .8) { resetIons(); batch++; bState = 'in'; bT = 0; } }
    else if (bState === 'in') { bT += dt; fadeK = Math.min(1, bT / .8); if (bT > .8) { bState = 'run'; fadeK = 1; } }
    stepIons(dt);
  }
  function writeIons() {
    for (let i = 0; i < MAX; i++) {
      const t = T[i];
      if (t < 0) { pA[i] = 0; pS[i] = 0; continue; }
      const ty = TY[t];
      pPos[i * 3] = X[i]; pPos[i * 3 + 1] = Y[i]; pPos[i * 3 + 2] = Z[i];
      pCol[i * 3] = ty.col.r; pCol[i * 3 + 1] = ty.col.g; pCol[i * 3 + 2] = ty.col.b;
      pK[i] = ty.k;
      let a = 1, s = ty.s * SZ[i];
      if (t === 7) { const u = AG[i] / LF[i]; a = 1 - u; s = ty.s * SZ[i] * (.35 + u * 1.1); }
      else if (t === 8 || t === 9) { a = 1 - AG[i] / LF[i]; }
      else if (t === 5 || t === 6) { a = clamp((H1 - Y[i]) / .5, 0, 1) * clamp(AG[i] / .15, 0, 1); s *= 1 + AG[i] * .15; }
      else { a = clamp((Y[i] - H0) / .35, 0, 1) * clamp((H1 - Y[i]) / .35, 0, 1) * clamp(AG[i] / .25, 0, 1); if (i === tr.i) s *= 1.35; }
      pA[i] = a; pS[i] = s;
    }
    pGeo.attributes.position.needsUpdate = true; pGeo.attributes.aC.needsUpdate = true; pGeo.attributes.aS.needsUpdate = true; pGeo.attributes.aA.needsUpdate = true; pGeo.attributes.aK.needsUpdate = true;
  }

  /* ---------------- stages ---------------- */
  const STAGES = S.stages;
  let stage = 0, dwell = 0, playing = !reduce, holdUntil = 0, now = 0, hoverSt = -1;
  const DW = i => i === 0 ? 8 : 11;

  /* ---------------- camera rig ---------------- */
  let W = 0, H = 0, DPR = 1;
  const rig = { cx: 0, cy: 3.6, cz: 0, d: 30, el: 15, az: -20, ox: 0, oy: 0 }, tgt = { ...rig };
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  let uaz = 0, uel = 0, idleT = 9;
  const TAN2 = 2 * Math.tan(15 * D2R);
  function camFor(s) {
    const f = L.f, span = L.total + EP * 2, wc = L.wc;
    switch (s) {
      case 1: return { c: [f.bpm.x + wc * .35, 3.5, 0], w: wc * 2.6 + 2.4, h: 7, el: 13, az: -16 };
      case 2: return { c: [f.cem.x, 3.5, 0], w: wc * 2.6 + 2.4, h: 7, el: 14, az: 20 };
      case 3: return { c: [f.aem.x, 3.5, 0], w: wc * 2.6 + 2.4, h: 7, el: 14, az: -20 };
      case 4: return { c: [f.base.x, 3.6, 0], w: wc * 2.2 + 2.6, h: 7.2, el: 20, az: 26 };
      case 5: return { c: [0, 4.1, 0], w: span + 2, h: 9, el: 18, az: 10 };
      default: return mob ? { c: [0, 3.6, 0], w: span * 1.04 + .6, h: 7.6, el: 18, az: -32 } : { c: [0, 3.65, 0], w: span * 1.08 + 3, h: 8.6, el: 15, az: -20 };
    }
  }
  function setTarget() {
    const s = camFor(stage);
    const side = (!mob && stage) ? 390 : 0, right = (!mob && !stage) ? 200 : 0, topR = mob ? 24 : 40, bot = mob ? 0 : 40;
    const effW = Math.max(200, W - side - right - (mob ? 0 : 40)), effH = Math.max(160, H - topR - bot);
    const dw = s.w * H / (TAN2 * effW), dh = s.h * H / (TAN2 * effH);
    Object.assign(tgt, { cx: s.c[0], cy: s.c[1], cz: s.c[2], d: Math.max(dw, dh), el: s.el, az: s.az, ox: (side - right) / 2, oy: (topR - bot) / 2 });
  }
  function snap() { Object.assign(rig, tgt); }
  function applyCam() {
    const drift = (playing && !reduce) ? Math.sin(now * .13) * 4 : 0;
    const az = (rig.az + uaz + drift + ptr.sx * 4) * D2R, el = clamp(rig.el + uel - ptr.sy * 3, 2, 70) * D2R;
    camera.position.set(rig.cx + Math.sin(az) * Math.cos(el) * rig.d, rig.cy + Math.sin(el) * rig.d, rig.cz + Math.cos(az) * Math.cos(el) * rig.d);
    camera.lookAt(rig.cx, rig.cy, rig.cz);
    camera.setViewOffset(W, H, -rig.ox, -rig.oy, W, H);
    scene.fog.density = .42 / rig.d;
  }
  function resize() {
    const r = box.getBoundingClientRect(); mob = innerWidth <= 820;
    W = Math.max(300, r.width); H = mob ? 430 : Math.round(clamp(W * .45, 520, 660));
    box.style.height = H + 'px';
    DPR = Math.min(devicePixelRatio || 1, mob ? 1.5 : 2);
    renderer.setPixelRatio(DPR); renderer.setSize(W, H, false);
    composer.setPixelRatio(DPR); composer.setSize(W, H);
    if (mob) bloom.resolution.set(W / 2, H / 2);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    pMat.uniforms.uScale.value = H * DPR / TAN2;
    measureBlocks(); setTarget(); snap(); applyCam();
    if (reduce || !running) renderOnce();
  }

  /* ---------------- labels ---------------- */
  let LBL = [], blocks = [];
  const trEl = document.createElement('div'); trEl.className = 'bx-lb bx-trace'; lbsEl.appendChild(trEl);
  const tmEl = document.createElement('div'); tmEl.className = 'bx-tm'; lbsEl.appendChild(tmEl);
  function mkLabels() {
    lbsEl.querySelectorAll('.bx-lb:not(.bx-trace)').forEach(e => e.remove());
    const f = L.f, top = H1 + .2, mid = YC + .4;
    const list = [
      { p: [L.els[0].x, H1 + 1.15, 0], t: S.anode + ' <b class="k-r">+</b>', st: [0, 5], main: 1 },
      { p: [L.els[1].x, H1 + 1.15, 0], t: S.cathode + ' <b class="k-b">−</b>', st: [0, 5], main: 1 },
      { p: [f.bpm.x, top, Z1 + .2], t: S.bpm, st: [0, 1], main: 1 },
      { p: [f.bpmR.x, top, Z1 + .2], t: S.bpm, st: [4] },
      { p: [f.aem.x, top, Z1 + .2], t: 'AEM', st: [0, 3, 2], main: 1 },
      { p: [f.cem.x, top, Z1 + .2], t: 'CEM', st: [0, 2, 3, 4], main: 1 },
      { p: [f.acid.x, H0 - .2, Z1 + .2], t: S.acid, st: [0, 1, 3], dn: 1 },
      { p: [f.feed.x, H0 - .2, Z1 + .2], t: S.feed, st: [0, 2, 3], dn: 1 },
      { p: [f.base.x, H0 - .2, Z1 + .2], t: S.base, st: [0, 2, 4], dn: 1 },
      { p: [f.bpm.x, mid, Z1 - .2], t: 'H₂O → <b class="k-r">H⁺</b> + <b class="k-b">OH⁻</b>', st: [1] },
      { p: [f.cem.x, mid, Z1 - .2], t: '<b class="k-n">NH₄⁺</b> ' + S.passes, st: [2] },
      { p: [f.aem.x, mid, Z1 - .2], t: '<b class="k-s">SO₄²⁻</b> ' + S.passes, st: [3] },
      { p: [f.base.x, mid + .5, Z1 - .3], t: '<b class="k-n">NH₄⁺</b> + <b class="k-b">OH⁻</b> → NH₃', st: [4] },
      { p: [f.base.x, H1 + .85, -1.6], t: S.recovery, st: [4] },
      { p: [f.acid.x, H1 + .85, -1.6], t: S.scrubber, st: [3] },
      { p: [L.comps[0].x, H1 - .2, 0], t: 'O₂', st: [5] },
      { p: [L.comps[L.comps.length - 1].x, H1 - .2, 0], t: 'H₂', st: [5] },
      { p: [0, H1 + 2.15, 0], t: S.dc, st: [5], main: 1 },
      { p: [L.els[0].x * .5, H1 + 1.95, 0], t: '<b class="k-g">e⁻</b> ' + S.eflow, st: [5] }
    ];
    LBL = list.map(l => {
      const el = document.createElement('div'); el.className = 'bx-lb' + (l.main ? ' bx-main' : '') + (l.dn ? ' bx-dn' : '');
      el.innerHTML = l.t; lbsEl.insertBefore(el, trEl);
      return Object.assign(l, { el, v: new THREE.Vector3(...l.p), w: 0, on: false });
    });
    LBL.sort((a, b) => (b.main ? 1 : 0) - (a.main ? 1 : 0));
    measureBlocks();
  }
  function measureBlocks() {
    const r = box.getBoundingClientRect();
    blocks = mob ? [] : ['.bx-batch', '#bx-ctl'].map(s => box.parentElement.querySelector(s)).filter(Boolean).map(e => { const b = e.getBoundingClientRect(); return { l: b.left - r.left - 8, r: b.right - r.left + 8, t: b.top - r.top - 8, b: b.bottom - r.top + 8 }; }).filter(b => b.r > b.l);
    LBL.forEach(l => { l.w = l.el.offsetWidth || 90; });
  }
  const V = new THREE.Vector3(), placed = [];
  function proj(x, y, z) { V.set(x, y, z).project(camera); return V.z <= 1 && V.x > -1.05 && V.x < 1.05 && V.y > -1.1 && V.y < 1.1 ? [(V.x * .5 + .5) * W, (-V.y * .5 + .5) * H] : null; }
  function updLabels() {
    placed.length = 0;
    const cardOn = !mob && stage;
    // tracer first so it never hides behind a fixed label
    let trOn = false;
    if (tr.i >= 0 && T[tr.i] >= 0 && asmDone) {
      const p = proj(X[tr.i], Y[tr.i], Z[tr.i]);
      if (p && !(cardOn && p[0] < 400)) {
        const ty = TY[T[tr.i]];
        if (trEl.dataset.t !== ty.f) { trEl.dataset.t = ty.f; trEl.textContent = ty.f; trEl.style.color = ty.css; tr.w = trEl.offsetWidth || 40; }
        const w = tr.w || 40, x0 = p[0] - w / 2, y0 = p[1] - 24 - 20;
        trEl.style.transform = `translate3d(${x0.toFixed(1)}px,${y0.toFixed(1)}px,0)`;
        tmEl.style.transform = `translate3d(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px,0)`;
        placed.push({ x: x0, y: y0, w, h: 24 }); trOn = true;
      }
    }
    trEl.classList.toggle('bx-on', trOn); tmEl.classList.toggle('bx-on', trOn);
    for (const l of LBL) {
      let show = asmDone && l.st.includes(stage);
      if (mob && !stage && !l.main) show = false;
      let p = null;
      if (show) { p = proj(l.v.x, l.v.y, l.v.z); if (!p) show = false; }
      if (show) {
        const w = l.w || 80, h = 24, x0 = clamp(p[0] - w / 2, 6, W - w - 6), y0 = l.dn ? p[1] + 11 : p[1] - h - 11;
        if (cardOn && x0 < 400) show = false;
        if (show && (y0 < 4 || y0 + h > H - 4)) show = false;
        if (show && blocks.some(b => x0 < b.r && x0 + w > b.l && y0 < b.b && y0 + h > b.t)) show = false;
        if (show && placed.some(q => x0 < q.x + q.w + 4 && x0 + w + 4 > q.x && y0 < q.y + q.h + 3 && y0 + h + 3 > q.y)) show = false;
        if (show) { placed.push({ x: x0, y: y0, w, h }); l.el.style.transform = `translate3d(${x0.toFixed(1)}px,${y0.toFixed(1)}px,0)`; }
      }
      if (show !== l.on) { l.on = show; l.el.classList.toggle('bx-on', show); }
    }
  }

  /* ---------------- UI: chips, card, model size ---------------- */
  const chipsEl = $('bx-chips'), card = $('bx-card');
  const ICON_P = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx=".8"/><rect x="7.4" y="1.5" width="2.6" height="9" rx=".8"/></svg>';
  const ICON_R = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.6v8.8c0 .5.5.8 1 .5l7-4.4c.4-.3.4-.8 0-1.1L4 1.1c-.5-.3-1 0-1 .5z"/></svg>';
  const playBtn = document.createElement('button'); playBtn.type = 'button'; playBtn.className = 'bx-play'; chipsEl.appendChild(playBtn);
  const chips = STAGES.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s.k; b.onclick = () => pick(i, true); chipsEl.appendChild(b); return b; });
  function setPlay(p) { playing = p; playBtn.innerHTML = p ? ICON_P : ICON_R; playBtn.setAttribute('aria-label', p ? S.pause : S.play); }
  playBtn.onclick = () => { if (reduce && !RM) { reduce = false; setPlay(true); holdUntil = 0; start(); return; } setPlay(!playing); holdUntil = 0; };
  setPlay(playing);
  $('bc-x').onclick = () => pick(0, true);
  function pick(i, user) {
    stage = i; dwell = 0; tr.i = -1; tr.cool = .3;
    chips.forEach((b, j) => { b.classList.toggle('bx-on', j === i); b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    if (user) { holdUntil = now + 20; const b = chips[i], cw = chipsEl; if (cw.scrollWidth > cw.clientWidth) cw.scrollTo({ left: cw.scrollLeft + b.getBoundingClientRect().left - cw.getBoundingClientRect().left - cw.clientWidth / 2 + b.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' }); }
    const s = STAGES[i];
    if (!i) card.classList.add('bx-off');
    else {
      card.classList.remove('bx-off'); card.classList.remove('bx-swap'); void card.offsetWidth; card.classList.add('bx-swap');
      $('bc-n').textContent = s.n; $('bc-t').textContent = s.t; $('bc-d').textContent = s.d;
      $('bc-f').innerHTML = s.f.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('');
    }
    setTarget();
    if (reduce || !running) { snap(); renderOnce(); }
  }
  const segBtns = [...document.querySelectorAll('#bx-seg button')];
  segBtns.forEach(b => b.addEventListener('click', () => {
    const n = +b.dataset.n; if (n === L.N) return;
    segBtns.forEach(o => o.setAttribute('aria-pressed', o === b ? 'true' : 'false'));
    box.classList.add('bx-swapping');
    setTimeout(() => {
      build(n); resetIons(); batch = 1; bState = 'run'; fadeK = 1;
      if (reduce) presim();
      setTarget(); snap(); applyCam(); measureBlocks();
      if (reduce || !running) renderOnce();
      requestAnimationFrame(() => box.classList.remove('bx-swapping'));
    }, 260);
  }));

  /* ---------------- current dial ---------------- */
  const dial = $('bx-dial'), knob = $('bx-knob');
  const arcPt = (deg, r) => { const a = (deg - 90) * D2R; return [46 + Math.cos(a) * r, 46 + Math.sin(a) * r]; };
  const arcPath = (a0, a1, r) => { const [x0, y0] = arcPt(a0, r), [x1, y1] = arcPt(a1, r); return `M${x0.toFixed(2)},${y0.toFixed(2)}A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)},${y1.toFixed(2)}`; };
  $('bx-arc0').setAttribute('d', arcPath(-135, 135, 44));
  { let s = ''; for (let i = 0; i <= 18; i++) { const a = -135 + i * 15, [x0, y0] = arcPt(a, 39.5), [x1, y1] = arcPt(a, i % 6 ? 37.5 : 35.5); s += `<line x1="${x0.toFixed(2)}" y1="${y0.toFixed(2)}" x2="${x1.toFixed(2)}" y2="${y1.toFixed(2)}" stroke="rgba(255,255,255,${i % 6 ? .18 : .4})" stroke-width="1"/>`; } $('bx-ticks').innerHTML = s; }
  let dragging = false;
  function setDial(v, user) {
    dialV = clamp(v, 0, 1); I = .35 + 1.85 * dialV;
    const deg = -135 + dialV * 270;
    knob.style.transform = `rotate(${deg}deg)`;
    $('bx-arc').setAttribute('d', dialV > .004 ? arcPath(-135, deg, 44) : '');
    const name = S.cur[dialV < .25 ? 0 : dialV < .55 ? 1 : dialV < .8 ? 2 : 3];
    $('bx-cvn').textContent = name;
    dial.setAttribute('aria-valuenow', Math.round(dialV * 100)); dial.setAttribute('aria-valuetext', name);
    drawDC(); ctl();
    if (user && (reduce || !running)) renderOnce();
  }
  function ctl() {
    const frac = Math.max(0, feedLeft / nFeed0);
    const lim = .15 + 2.4 * Math.pow(frac, .8), eff = Math.min(I, lim);
    const energy = (.6 + .55 * I) / Math.max(.15, eff / I);
    $('bx-b1').style.width = (eff / 2.2 * 100).toFixed(1) + '%';
    $('bx-b2').style.width = Math.min(100, energy / 3.2 * 100).toFixed(1) + '%';
    $('bx-warn').classList.toggle('bx-on', bState === 'run' && I > lim + .03);
  }
  const dialAngle = e => { const b = dial.getBoundingClientRect(); return Math.atan2(e.clientX - (b.left + b.width / 2), -(e.clientY - (b.top + b.height / 2))) / D2R; };
  dial.addEventListener('pointerdown', e => { dragging = true; dial.setPointerCapture(e.pointerId); dial.style.cursor = 'grabbing'; const a = dialAngle(e); if (a > -150 && a < 150) setDial((clamp(a, -135, 135) + 135) / 270, true); holdUntil = now + 20; e.preventDefault(); });
  dial.addEventListener('pointermove', e => { if (!dragging) return; const a = dialAngle(e); if (Math.abs(a) > 160) return; setDial((clamp(a, -135, 135) + 135) / 270, true); });
  const endDial = () => { dragging = false; dial.style.cursor = ''; };
  dial.addEventListener('pointerup', endDial); dial.addEventListener('pointercancel', endDial);
  dial.addEventListener('dblclick', () => setDial(.35, true));
  dial.addEventListener('keydown', e => {
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowUp') { setDial(dialV + .05, true); e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'ArrowDown') { setDial(dialV - .05, true); e.preventDefault(); }
    else if (k === 'Home') { setDial(0, true); e.preventDefault(); }
    else if (k === 'End') { setDial(1, true); e.preventDefault(); }
  });

  /* ---------------- HUD ---------------- */
  const kq = { split: $('bk-split'), nh3: $('bk-nh3'), acid: $('bk-acid'), gas: $('bk-gas') };
  function hud() {
    kq.split.textContent = fmt(cnt.split); kq.nh3.textContent = fmt(cnt.nh3); kq.acid.textContent = fmt(cnt.acid);
    kq.gas.innerHTML = `${fmt(cnt.h2)}<small>H₂</small> ${fmt(cnt.o2)}<small>O₂</small>`;
    const moved = clamp(1 - feedLeft / nFeed0, 0, 1);
    $('bx-ring').setAttribute('stroke-dashoffset', (94.25 * (1 - moved)).toFixed(2));
    $('bx-bt').textContent = S.batch + ' ' + batch;
    $('bx-bph').textContent = bState === 'done' ? S.done : bState === 'run' ? Math.round(moved * 100) + S.moved : S.refill;
    ctl();
  }

  /* ---------------- pointer: hover, click, drag to turn ---------------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hitSt(e) {
    const r = box.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(picks, false); return h.length ? h[0].object.userData.st : -1;
  }
  let drag = null, dragMoved = false;
  box.addEventListener('pointerdown', e => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, az: uaz, el: uel, id: e.pointerId, type: e.pointerType, moved: false }; dragMoved = false; });
  box.addEventListener('pointermove', e => {
    const r = box.getBoundingClientRect(); ptr.x = (e.clientX - r.left) / r.width * 2 - 1; ptr.y = (e.clientY - r.top) / r.height * 2 - 1;
    if (drag && e.pointerId === drag.id) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy) * (drag.type === 'mouse' ? 0 : 1.2)) { drag.moved = true; dragMoved = true; box.classList.add('bx-drag'); try { box.setPointerCapture(e.pointerId); } catch (_) { } }
      if (drag.moved) { uaz = clamp(drag.az - dx * .25, -80, 80); if (drag.type === 'mouse') uel = clamp(drag.el + dy * .15, -8, 30); idleT = 0; if (reduce || !running) renderOnce(); return; }
    }
    if (e.pointerType === 'mouse' && asmDone) { hoverSt = hitSt(e); box.classList.toggle('bx-hov', hoverSt > 0); }
  });
  const endDrag = () => { drag = null; box.classList.remove('bx-drag'); };
  box.addEventListener('pointerup', endDrag); box.addEventListener('pointercancel', endDrag);
  box.addEventListener('pointerleave', () => { ptr.x = ptr.y = 0; hoverSt = -1; box.classList.remove('bx-hov'); });
  box.addEventListener('click', e => {
    if (dragMoved) { dragMoved = false; return; }
    if (!asmDone) { asmT = 1; asmAuto = 1; return; }
    const s = hitSt(e);
    if (s > 0) pick(s === stage ? 0 : s, true); else if (stage) pick(0, true);
  });

  /* ---------------- frame ---------------- */
  let last = 0, running = false, raf = 0, frames = 0;
  function animateParts(dt) {
    liquids.forEach(m => { m.uniforms.uT.value = now; });
    const moved = clamp(1 - feedLeft / nFeed0, 0, 1);
    const kk = 1 - Math.exp(-dt * 4);
    const fk = st => stage ? (stage === st ? 1.75 : hoverSt === st ? 1.25 : .42) : (hoverSt === st ? 1.6 : 1);
    L.comps.forEach(c => {
      const prog = c.s === 'acid' || c.s === 'base' ? .75 + moved * .9 : c.s === 'feed' ? 1.25 - moved * .75 : 1;
      const to = c.lm.userData.k0 * prog * (stage ? (stage === c.lm.userData.st ? 1.35 : .7) : hoverSt === c.lm.userData.st ? 1.4 : 1);
      c.lm.uniforms.uK.value = lerp(c.lm.uniforms.uK.value, to, kk);
    });
    memMats.forEach(o => {
      const f = fk(o.st), dim = stage && stage !== o.st;
      o.m.opacity = lerp(o.m.opacity, o.op * (dim ? .55 : 1), kk);
      o.m.emissiveIntensity = lerp(o.m.emissiveIntensity, o.em * (dim ? .6 : f > 1 ? 1.6 : 1), kk);
    });
    rims.forEach(m => { m.userData.k = lerp(m.userData.k, fk(m.userData.st), kk); m.color.copy(m.userData.base).multiplyScalar(m.userData.k); });
    L.mems.forEach(m => { if (!m.jm) return; m.jp *= Math.exp(-dt * 5); m.jm.opacity = .025 + Math.min(1, m.jp) * (stage === 1 ? .11 : .06); });
    pipes.forEach(m => { m.uniforms.uOff.value += m.uniforms.uSp.value * dt * (m.uniforms.uGap.value < 1 ? .55 + .45 * I : 1); });
    warm.intensity = 4.5 + Math.sin(now * 2.1) * .8; cool.intensity = 4.5 + Math.cos(now * 1.7) * .8;
  }
  function updTracer(dt) {
    tr.cool -= dt;
    if (tr.i < 0) return;
    const i = tr.i, t = T[i];
    if (t < 0 || !stage) { tr.i = -1; return; }
    const resting = t <= 4 && MG[i] <= 0 && !(t === 0 && RT[i] > 0);
    tr.idle = resting ? tr.idle + dt : 0;
    if (tr.idle > 1.5) { tr.i = -1; tr.cool = .6; }
  }
  function step(ts) {
    if (!running) return;
    if (mob && last && ts - last < 30) { raf = requestAnimationFrame(step); return; }
    const dt = last ? Math.min(.05, (ts - last) / 1000) : .016; last = ts; now += dt; frames++;
    if (!asmDone) {
      const r = box.getBoundingClientRect(), vh = innerHeight || 800;
      if (r.top < vh * .7) asmAuto += dt / 2.4;
      asmT = Math.max(asmT, asmAuto);
      asmS = lerp(asmS, clamp(asmT, 0, 1), 1 - Math.exp(-dt * 3.4));
      if (asmT >= 1 && asmS > .998) { asmS = 1; asmDone = true; }
      applyAsm();
    }
    pMat.uniforms.uFade.value = (asmDone ? Math.min(1, pMat.uniforms.uFade.value + dt * 1.5) : 0) * fadeK;
    if (asmDone) {
      runModel(dt);
      if (playing && now >= holdUntil && !dragging) { dwell += dt; if (dwell > DW(stage)) pick((stage + 1) % STAGES.length, false); }
    }
    $('bx-prog').style.width = (playing && asmDone && now >= holdUntil ? clamp(dwell / DW(stage), 0, 1) * 100 : 0) + '%';
    animateParts(dt); updTracer(dt); writeIons();
    idleT += dt; if (idleT > 3.5) { uaz = lerp(uaz, 0, 1 - Math.exp(-dt * .7)); uel = lerp(uel, 0, 1 - Math.exp(-dt * .7)); }
    const k = 1 - Math.exp(-dt * 1.8);
    for (const p of ['cx', 'cy', 'cz', 'd', 'el', 'az', 'ox', 'oy']) rig[p] = lerp(rig[p], tgt[p], k);
    ptr.sx = lerp(ptr.sx, ptr.x, 1 - Math.exp(-dt * 2)); ptr.sy = lerp(ptr.sy, ptr.y, 1 - Math.exp(-dt * 2));
    applyCam(); composer.render(); updLabels();
    if (frames % 6 === 0) hud();
    raf = requestAnimationFrame(step);
  }
  function renderOnce() { applyCam(); writeIons(); composer.render(); updLabels(); hud(); }
  function start() { if (running || reduce) return; running = true; last = 0; raf = requestAnimationFrame(step); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function presim() {
    // a still frame for reduced motion: a batch about half way through
    const keep = stage; stage = 0;
    for (let i = 0; i < 260; i++) runModel(.05);
    stage = keep; tr.i = -1;
    for (let i = 0; i < MAX; i++) if (T[i] === 7 || T[i] === 8 || T[i] === 9) kill(i);
  }

  build(1); resetIons(); drawDC();
  setDial(.35, false);
  new ResizeObserver(() => { requestAnimationFrame(resize); }).observe(box);
  resize();
  if (reduce) { asmS = 1; asmDone = true; applyAsm(); presim(); pMat.uniforms.uFade.value = 1; }
  pick(0, false);
  animateParts(.016); writeIons(); hud();
  loadEl.classList.add('bx-gone');
  if (reduce) renderOnce();
  let inView = !('IntersectionObserver' in window);
  if (!inView) new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; if (inView) start(); else stop(); }), { threshold: .05 }).observe(box);
  else start();
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (inView) start(); });
  renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); loadEl.textContent = S.lost; loadEl.classList.remove('bx-gone'); });
}

{
  const box = document.getElementById('bx-cv');
  let booted = false;
  const boot = () => {
    if (booted) return; booted = true;
    Promise.all([
      import('three'),
      import('three/addons/postprocessing/EffectComposer.js'),
      import('three/addons/postprocessing/RenderPass.js'),
      import('three/addons/postprocessing/UnrealBloomPass.js'),
      import('three/addons/postprocessing/OutputPass.js'),
      import('three/addons/environments/RoomEnvironment.js'),
      import('three/addons/geometries/RoundedBoxGeometry.js')
    ]).then(([T, a, b, c, d, e, f]) => {
      try { run(T, a.EffectComposer, b.RenderPass, c.UnrealBloomPass, d.OutputPass, e.RoomEnvironment, f.RoundedBoxGeometry); }
      catch (err) { console.error(err); noGL(); }
    }).catch(err => { console.warn('3D model could not load', err); noGL(); });
  };
  if (box && doc.classList.contains('has-gl')) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); boot(); } }, { rootMargin: '900px 0px' });
      io.observe(box);
    } else boot();
  } else if (box) noGL();
}
