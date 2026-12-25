// Trofeo cubo · vista despiezada (modo «explode»), estilo dibujo técnico. v2 simplificada (14/12/2026): sin barra de herramientas ni lista de piezas; el panel es la compra.
// Uso: <div data-tcx-mount>[<div data-tcx-config>…campos de grabado…</div>]</div> + este script.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import CSS from './explode.css';
import RUTAS from './rutas.json';

const SCRIPT_BASE = (() => { try { return new URL('.', document.currentScript.src).href; } catch (e) { return './'; } })();

// ---------- Piezas (de los STEP V07 y los planos; lo que no tiene dato: «Sin definir») ----------
// Orden estructural: 01 tapa … 09 gomas. off = desplazamiento (mm) a lo largo del eje del despiece al 100 %.
const SD = 'Sin definir';
const PIEZAS = [
  { id: 'TAPA', nombre: 'Tapa', sub: 'Tapa superior grabada', spec: '95,9 × 95,9 × 3 mm',
    overview: 'Lleva tu nombre, maratón, año y tiempo.',
    specs: [['Medidas', '95,9 × 95,9 × 3 mm'], ['Material', 'Aluminio 6061 · CNC'], ['Grabado', '0,5 mm · letra ≈4 mm']],
    proc: 'tapa', rot: 90, at: [50, 50, 97], off: 228, mat: 'alu' },
  { id: 'CUERPO', nombre: 'Cuerpo', sub: 'Cubo hueco', spec: 'Aluminio 6061',
    overview: '100 × 100 × 100 mm. Recorrido delante, MAJOR SERIES detrás.',
    specs: [['Medidas', '100 × 100 × 100 mm'], ['Cara frontal', 'Recorrido'], ['Cara trasera', 'MAJOR SERIES']],
    file: 'cuerpo', rot: 0, at: [50, 50, 0], off: 186, mat: 'alu' },
  { id: 'MEDALLA', nombre: 'Medalla', sub: 'No incluida', spec: 'la tuya',
    overview: 'La tuya. No incluida.',
    specs: [['Incluida', 'No, es la tuya'], ['Medida máx.', SD], ['Hueco de la U', '5,4 mm']],
    proc: 'medalla', rot: 0, at: [50, 50, 15], off: 78, mat: 'alu' },
  { id: 'TORNILLO', nombre: 'Tornillo', sub: 'Prisionero de punta plana', spec: 'agujero Ø6,35 mm',
    overview: 'Fija la medalla a la pieza U.',
    specs: [['Agujero', 'Ø6,35 mm (plano)'], ['Punta', 'Plana'], ['Métrica / largo', SD]],
    proc: 'tornillo', rot: 0, at: [50, 50, 20], off: 62, mat: 'acero' },
  { id: 'IMAN_U', nombre: 'Imán de la U', sub: 'Imán dentro del canal de la U', spec: SD,
    overview: 'Une la pieza U a la base.',
    specs: [['Medidas', SD], ['Tipo', SD], ['Fuerza', SD]],
    proc: 'imanU', rot: 90, at: [50, 50, 12], off: 55, mat: 'acero' },
  { id: 'U', nombre: 'Pieza U', sub: 'Soporte de la medalla', spec: '30 × 7,4 × 14 mm',
    overview: 'Sostiene la medalla de pie.',
    specs: [['Medidas', '30 × 7,4 × 14 mm'], ['Acabado', 'Negro mate'], ['Material', SD]],
    file: 'pieza-u', dedup: true, rot: 90, at: [50, 50, 11], off: 36, mat: 'negro' },
  { id: 'BASE', nombre: 'Base', sub: 'Base negra · cara lisa arriba', spec: '93,7 × 93,7 × 15,1 mm',
    overview: 'Cierra el cubo por abajo.',
    specs: [['Medidas', '93,7 × 93,7 × 15,1 mm'], ['Acabado', 'Negro mate'], ['Material', SD]],
    file: 'base', rot: 90, at: [50, 50, -4.1], off: 22, mat: 'negro' },
  { id: 'IMAN_BASE', nombre: 'Imán de la base', sub: 'En la ranura central de la base', spec: 'ranura 30,4 × 5,4 × 13',
    overview: 'Atrae al imán de la U.',
    specs: [['Ranura', '30,4 × 5,4 × 13 mm'], ['Imán', SD], ['Fuerza', SD]],
    proc: 'imanBase', rot: 90, at: [50, 50, -4.0], off: 2, mat: 'acero' },
  { id: 'GOMAS', nombre: 'Gomas', sub: '4 gomas antideslizantes', spec: '4 × Ø17 mm',
    overview: 'Cuatro apoyos antideslizantes.',
    specs: [['Alojamiento', '4 × Ø17 mm'], ['Grosor', SD], ['Material', SD]],
    proc: 'gomas', rot: 0, at: [50, 50, -5.1], off: 0, mat: 'goma' },
];
const CENTRO = new THREE.Vector3(50, 50, 50);
const pad = n => String(n).padStart(2, '0');
const up = s => s.toLocaleUpperCase('es');
const RACE_ES = { TOKYO: 'Tokio', BOSTON: 'Boston', LONDON: 'Londres', SYDNEY: 'Sídney', BERLIN: 'Berlín', CHICAGO: 'Chicago', 'NEW YORK': 'Nueva York' };

// ---------- Geometría ----------
function dedupeTris(g) { // quita triángulos repetidos (misma terna de vértices): la pieza U del GLB los trae duplicados y EdgesGeometry dibujaba todas las aristas
  const P = g.attributes.position, I = g.index ? g.index.array : null, n = (I ? I.length : P.count) / 3, seen = new Set(), out = [], q = v => Math.round(v * 1000);
  const key = i => q(P.getX(i)) + ',' + q(P.getY(i)) + ',' + q(P.getZ(i));
  for (let t = 0; t < n; t++) { const a = I ? I[3 * t] : 3 * t, b = I ? I[3 * t + 1] : 3 * t + 1, c = I ? I[3 * t + 2] : 3 * t + 2, k = [key(a), key(b), key(c)].sort().join('|'); if (seen.has(k)) continue; seen.add(k); out.push(a, b, c); }
  g.setIndex(out); return g;
}
function roundedRect(w, r) { const s = new THREE.Shape(), h = w / 2; s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.absarc(h - r, -h + r, r, -Math.PI / 2, 0); s.lineTo(h, h - r); s.absarc(h - r, h - r, r, 0, Math.PI / 2); s.lineTo(-h + r, h); s.absarc(-h + r, h - r, r, Math.PI / 2, Math.PI); s.lineTo(-h, -h + r); s.absarc(-h + r, -h + r, r, Math.PI, Math.PI * 1.5); return s; }
function procGeometry(kind) {
  if (kind === 'tapa') { // contorno del STEP de la tapa: 95,9 × 95,9 × 3, esquinas R0,5; el grabado se dibuja aparte (en vivo)
    const g = new THREE.ExtrudeGeometry(roundedRect(95.9, 0.5), { depth: 3, bevelEnabled: false, curveSegments: 4 }); return g;
  }
  if (kind === 'medalla') {
    const r = 40, t = 4, bev = 0.6; const sh = new THREE.Shape(); sh.absarc(0, 0, r - bev, 0, Math.PI * 2, false);
    const slot = new THREE.Path(); const sw = 12, sh2 = 1.8, sy = 33;
    slot.moveTo(-sw, sy - sh2); slot.lineTo(sw, sy - sh2); slot.absarc(sw, sy, sh2, -Math.PI / 2, Math.PI / 2, false); slot.lineTo(-sw, sy + sh2); slot.absarc(-sw, sy, sh2, Math.PI / 2, Math.PI * 1.5, false);
    sh.holes.push(slot);
    const g = new THREE.ExtrudeGeometry(sh, { depth: t - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 72 });
    g.translate(0, 0, bev); g.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); g.translate(-1.3, 0, r); return g;
  }
  if (kind === 'gomas') return mergeGeometries([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => { const c = new THREE.CylinderGeometry(8.5, 8.5, 1.2, 48); c.rotateX(Math.PI / 2); c.translate(sx * 32.5, sy * 32.5, 0.6); return c; }));
  if (kind === 'imanBase') { const b = new THREE.BoxGeometry(30.2, 5.2, 12.8); b.translate(0, 0, 6.4); return b; }
  if (kind === 'imanU') { const b = new THREE.BoxGeometry(28, 5.2, 3); b.translate(0, 0, 1.5); return b; }
  if (kind === 'tornillo') { const body = new THREE.CylinderGeometry(3, 3, 6, 40); body.rotateZ(Math.PI / 2); body.translate(-4.3, 0, 0); const hex = new THREE.CylinderGeometry(1.6, 1.6, 0.4, 6); hex.rotateZ(Math.PI / 2); hex.translate(-7.45, 0, 0); return mergeGeometries([body.toNonIndexed(), hex.toNonIndexed()]); }
}

// ---------- Recorrido de la cara frontal (+X): uno por maratón ----------
// Los 7 recorridos salen de los dibujos del DWG «RUTAS.dwg» (Drive de BLOQUE); Berlín es el surco original del CAD. Cada uno es un surco de 0,5 mm de ancho y 1 mm de profundo sobre la cara de 100 × 100 mm.
const RUTA_DEF = 'BERLIN';
function ringV2(a) { const o = []; for (let i = 0; i < a.length; i += 2) o.push(new THREE.Vector2(a[i], a[i + 1])); return o; }
function makeRouteSwapper(geom) { // geom: cuerpo ya escalado y centrado (mm); quita el surco original de la cara +X y deja el resto
  const g = geom.index ? geom.toNonIndexed() : geom, P = g.attributes.position, xF = geom.boundingBox.max.x, y0 = (geom.boundingBox.min.y + geom.boundingBox.max.y) / 2, z0 = geom.boundingBox.min.z, e = 0.02;
  const keep = [];
  for (let t = 0; t < P.count; t += 3) {
    let nF = 0, nG = 0;
    for (let k = 0; k < 3; k++) { const x = P.getX(t + k); if (Math.abs(x - xF) < e) nF++; else if (Math.abs(x - (xF - 1)) < e) nG++; }
    if (nF === 3 || nG > 0) continue; // cara (z. con surco), suelo y paredes del surco
    for (let k = 0; k < 3; k++) keep.push(P.getX(t + k), P.getY(t + k), P.getZ(t + k));
  }
  const base = new Float32Array(keep), cache = {};
  function front(key) {
    const R = RUTAS[key]; if (!R) return null;
    const out = [];
    const V = (x, u, v) => [x, y0 + u - 50, z0 + v];
    const tri = (a, b, c) => out.push(...a, ...b, ...c);
    const cap = (polys, x) => { for (const [ext, holes] of polys) {
      const c = ringV2(ext), hs = holes.map(ringV2), pts = c.concat(...hs);
      for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(c, hs)) {
        let a = pts[i], b = pts[j], d = pts[k];
        if ((b.x - a.x) * (d.y - a.y) - (b.y - a.y) * (d.x - a.x) < 0) { const q = b; b = d; d = q; } // antihorario en (u,v) = normal +X
        tri(V(x, a.x, a.y), V(x, b.x, b.y), V(x, d.x, d.y));
      } } };
    cap(R.f, xF);       // cara con el surco recortado
    cap(R.p, xF - 1);   // fondo del surco
    for (const [ext, holes] of R.p) for (const r of [ext, ...holes]) { // paredes, con la normal hacia dentro del surco
      for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length, au = r[i], av = r[i + 1], bu = r[j], bv = r[j + 1];
        if (au === bu && av === bv) continue;
        const At = V(xF, au, av), Bt = V(xF, bu, bv), Bb = V(xF - 1, bu, bv), Ab = V(xF - 1, au, av);
        tri(At, Bt, Bb); tri(At, Bb, Ab); }
    }
    return out;
  }
  return { keys: Object.keys(RUTAS), build(key) {
    if (!RUTAS[key]) key = RUTA_DEF;
    if (cache[key]) return cache[key];
    const add = front(key), pos = new Float32Array(base.length + add.length); pos.set(base); pos.set(add, base.length);
    const ng = new THREE.BufferGeometry(); ng.setAttribute('position', new THREE.BufferAttribute(pos, 3)); ng.computeVertexNormals(); ng.computeBoundingBox();
    return (cache[key] = ng); } };
}

// ---------- Material iridiscente (hover / pieza aislada) ----------
const U_TIME = { value: 0 };
function iriMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, clipping: true,
    uniforms: { opacity: { value: 1 }, uTime: U_TIME },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vW;
      #include <clipping_planes_pars_vertex>
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vec4 mvPosition=viewMatrix*w; vV=-mvPosition.xyz; vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mvPosition;
        #include <clipping_planes_vertex>
      }`,
    fragmentShader: `uniform float opacity; uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vW;
      #include <clipping_planes_pars_fragment>
      vec3 pal(float t){ vec3 c0=vec3(1.0,0.62,0.86), c1=vec3(0.55,0.68,1.0), c2=vec3(1.0,0.9,0.58), c3=vec3(0.56,1.0,0.86);
        t=fract(t)*4.0; if(t<1.0) return mix(c0,c1,t); if(t<2.0) return mix(c1,c2,t-1.0); if(t<3.0) return mix(c2,c3,t-2.0); return mix(c3,c0,t-3.0); }
      void main(){
        #include <clipping_planes_fragment>
        vec3 N=normalize(vN); vec3 V=normalize(vV); if(!gl_FrontFacing) N=-N; float ndv=clamp(dot(N,V),0.0,1.0);
        float t=(1.0-ndv)*0.8 + dot(vW, vec3(0.004,0.006,0.003)) + dot(N, vec3(0.16,0.3,0.1)) + uTime*0.04;
        vec3 col=pal(t); vec3 L=normalize(vec3(0.4,0.8,0.6)); float dif=0.62+0.38*max(dot(N,L),0.0);
        float spec=pow(max(dot(reflect(-L,N),V),0.0),40.0); float fres=pow(1.0-ndv,3.0);
        gl_FragColor=vec4(col*dif + vec3(1.0)*spec*0.5 + col*fres*0.3, opacity); }`,
  });
}

// ---------- Grabado de la tapa (textura en vivo) ----------
function makeEngraver() {
  const S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const ctx = cv.getContext('2d'); const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; tex.colorSpace = THREE.SRGBColorSpace;
  const mm = S / 95.9; const X = x => (x + 1.05) * mm, Y = y => (94.85 - y) * mm; // coordenadas del STEP de la tapa
  let last = { name: 'Thomas Weber', race: 'BERLIN', year: '2026', time: '2:58:34' }, lastMode = 'line';
  function draw(d, mode) {
    last = d || last; lastMode = mode || lastMode;
    ctx.clearRect(0, 0, S, S);
    ctx.font = `400 ${5.2 * mm}px "JetBrains Mono", "DejaVu Sans Mono", Menlo, Consolas, monospace`;
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = lastMode === 'iri' ? 'rgba(28,28,40,.82)' : 'rgba(255,255,255,.92)';
    const fit = (txt, maxw) => { const w = ctx.measureText(txt).width; return w > maxw ? maxw / w : 1; };
    const line = (txt, x, y, align, maxw) => { ctx.save(); const k = fit(txt, maxw); ctx.translate(X(x), Y(y)); ctx.scale(k, 1); ctx.textAlign = align; ctx.fillText(txt, 0, 0); ctx.restore(); };
    line(last.name, 3.5, 86.5, 'left', 86 * mm);
    line(`${up(last.race)} ${last.year}`, 3.5, 3.5, 'left', 52 * mm);
    line(last.time, 90.3, 3.5, 'right', 30 * mm);
    tex.needsUpdate = true;
  }
  return { tex, draw, get: () => last };
}

// ---------- Montaje ----------
function mount(host, opts = {}) {
  if (host.__tcx) return host.__tcx;
  if (!document.getElementById('tcx-css')) { const st = document.createElement('style'); st.id = 'tcx-css'; st.textContent = CSS; document.head.appendChild(st); }
  const base = opts.base || host.dataset.tcxBase || SCRIPT_BASE;
  const config = host.querySelector('[data-tcx-config]');
  const product = host.dataset.tcxProduct || 'Cubo';
  host.classList.add('tcx');
  const wrap = document.createElement('div'); wrap.className = 'tcx-in';
  wrap.innerHTML = `
  <div class="tcx-frame">
    <div class="tcx-stage">
      <canvas class="tcx-c" aria-label="Vista despiezada del Trofeo Cubo"></canvas>
      <svg class="tcx-lines" aria-hidden="true"></svg>
      <div class="tcx-labels"></div>
      <div class="tcx-load">Cargando</div>
      <div class="tcx-part" hidden>
        <p class="tcx-pt"><span class="tcx-pn"></span><b class="tcx-pname"></b></p>
        <p class="tcx-pov"></p>
        <div class="tcx-nav">
          <button type="button" class="tcx-prev" aria-label="Pieza anterior"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
          <button type="button" class="tcx-next" aria-label="Pieza siguiente"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
          <button type="button" class="tcx-back">Volver</button>
        </div>
      </div>
      <div class="tcx-bar">
        <button type="button" class="tcx-btn"><span>Despiezar</span></button>
        <div class="tcx-sl"><input type="range" min="0" max="100" step="1" value="0" aria-label="Despiece"></div>
      </div>
    </div>
    <aside class="tcx-panel"><div class="tcx-slot"></div></aside>
  </div>`;
  host.appendChild(wrap);
  const $ = s => wrap.querySelector(s);
  const stage = $('.tcx-stage'), canvas = $('.tcx-c'), svg = $('.tcx-lines'), labelsEl = $('.tcx-labels');
  const slider = $('.tcx-sl input'), btn = $('.tcx-btn'), btnTxt = $('.tcx-btn span');
  const panel = $('.tcx-panel'), slot = $('.tcx-slot');
  if (config) { slot.appendChild(config); config.hidden = false; config.classList.add('tcx-config'); }

  // sin WebGL: el configurador queda a la vista en el panel general
  function noGL(msg) { host.classList.add('tcx-nogl'); $('.tcx-load').textContent = msg; }

  const state = { ex: 0, tween: null, focus: -1, fT: 0, fTarget: 0, hover: -1, labelsOn: false, ready: false, dragging: false, cutOn: false, cutT: 0 };
  host.__tcx = state;

  // ---------- Three ----------
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); }
  catch (e) { noGL('Tu navegador no puede mostrar el 3D.'); return state; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.localClippingEnabled = true;
  // corte: plano vertical paralelo a la cara del recorrido; quita la mitad delantera y deja ver la medalla
  const CUT_X = 3.4, CUT_OFF = 80;
  const cutPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), CUT_OFF), CLIP = [cutPlane];
  const capMat = new THREE.ShaderMaterial({ side: THREE.BackSide, clipping: true, clippingPlanes: CLIP, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    uniforms: { dpr: { value: renderer.getPixelRatio() } },
    vertexShader: '#include <clipping_planes_pars_vertex>\nvoid main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;\n#include <clipping_planes_vertex>\n}',
    fragmentShader: 'uniform float dpr;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\nfloat s = mod(gl_FragCoord.x + gl_FragCoord.y, 6.0 * dpr); vec3 c = s < 1.0 * dpr ? vec3(0.62) : vec3(0.085); gl_FragColor = vec4(c, 1.0); }' });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -3000, 3000);
  const QP = new URLSearchParams(location.search);
  const AZ = parseFloat(QP.get('az') || host.dataset.tcxAz || '0.78'); // 1 = isométrica pura; <1 enseña más la cara del recorrido
  const ROLL = parseFloat(QP.get('roll') || host.dataset.tcxRoll || '0'); // grados que se inclina la cámara para que el eje del despiece sea una diagonal
  const ISO = new THREE.Vector3(1, parseFloat(QP.get('el') || '0.62'), AZ).normalize(); // 3/4 algo elevado (~25°)
  // ---------- Rotación 360° (25/12/2026) ----------
  // Órbita de la cámara alrededor del eje vertical: azimut libre (vuelta completa) e inclinación limitada.
  // En reposo (orbAz = AZ0, orbEl = EL0) la dirección coincide exactamente con ISO: la vista inicial no cambia.
  const AZ0 = Math.atan2(ISO.z, ISO.x), EL0 = Math.asin(ISO.y);
  const EL_MIN = THREE.MathUtils.degToRad(-62), EL_MAX = THREE.MathUtils.degToRad(76); // desde abajo (gomas) hasta casi cenital (tapa grabada)
  const orb = { az: AZ0, el: EL0, vAz: 0, vEl: 0, active: false, moved: false };
  const orbDir = ISO.clone();
  function orbUpdateDir() {
    if (orb.az === AZ0 && orb.el === EL0) { orbDir.copy(ISO); return; }
    const c = Math.cos(orb.el); orbDir.set(c * Math.cos(orb.az), Math.sin(orb.el), c * Math.sin(orb.az));
  }
  function orbClampEl() { if (orb.el < EL_MIN) { orb.el = EL_MIN; orb.vEl = 0; } else if (orb.el > EL_MAX) { orb.el = EL_MAX; orb.vEl = 0; } }
  camera.up.set(0, 1, 0).applyAxisAngle(ISO, -THREE.MathUtils.degToRad(ROLL));
  const root = new THREE.Group(); root.rotation.x = -Math.PI / 2; scene.add(root); // el cubo de pie: Z del STEP -> arriba (+Y); Y del STEP -> -Z; cara del recorrido (+X del STEP) a la derecha, de cara a la cámara
  const engr = makeEngraver();
  const parts = [];
  const FILL = 0x0d0d0d;

  const guideMat = new THREE.LineDashedMaterial({ color: 0xbdbdbd, dashSize: 2.2, gapSize: 2.6, transparent: true, opacity: 0 });
  const guideGeo = new THREE.BufferGeometry(); guideGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6 * 16), 3));
  guideMat.clippingPlanes = CLIP;
  const guides = new THREE.LineSegments(guideGeo, guideMat); root.add(guides);

  // suelo: sombra de contacto suave y una elipse tenue bajo las gomas (no se mueve al despiezar)
  const GROUND_Z = -5.1 - CENTRO.z;
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { opacity: { value: 1 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float opacity; varying vec2 vU;
      void main(){ vec2 q = abs(vU) * 240.0 / 2.0; vec2 d = max(q - vec2(44.0), 0.0); float r = length(d) + min(max(q.x - 44.0, q.y - 44.0), 0.0);
        float core = 1.0 - smoothstep(-30.0, 10.0, r); float halo = 1.0 - smoothstep(0.0, 70.0, r);
        gl_FragColor = vec4(0.0, 0.0, 0.0, opacity * (core * 0.55 + halo * 0.35)); }` }));
  shadow.renderOrder = -2;
  const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, k) => new THREE.Vector3(Math.cos(k / 128 * Math.PI * 2) * 105, Math.sin(k / 128 * Math.PI * 2) * 105, 0))),
    new THREE.LineDashedMaterial({ color: 0xbdbdbd, dashSize: 2, gapSize: 3, transparent: true, opacity: 0.16, depthWrite: false }));
  ring.computeLineDistances(); ring.renderOrder = -1;
  const ground = new THREE.Group(); ground.add(shadow); root.add(ground);
  async function load() {
    const loader = new GLTFLoader();
    for (const [i, p] of PIEZAS.entries()) {
      let geom;
      if (p.proc) geom = procGeometry(p.proc);
      else {
        const gltf = await loader.loadAsync(base + 'modelos/' + p.file + '.glb');
        gltf.scene.updateMatrixWorld(true);
        gltf.scene.traverse(o => { if (o.isMesh && !geom) { geom = o.geometry.clone(); geom.applyMatrix4(o.matrixWorld); } });
        geom.scale(1000, 1000, 1000);
        if (geom.attributes.uv) geom.deleteAttribute('uv');
        geom.computeBoundingBox(); const b0 = geom.boundingBox;
        geom.translate(-(b0.min.x + b0.max.x) / 2, -(b0.min.y + b0.max.y) / 2, -b0.min.z);
      }
      if (p.proc === 'tapa') { geom.computeBoundingBox(); }
      if (p.dedup) dedupeTris(geom);
      geom.computeVertexNormals(); geom.computeBoundingBox();
      let route = null, routeKey = null;
      if (p.id === 'CUERPO') { route = makeRouteSwapper(geom); routeKey = (readConfig().race || RUTA_DEF).toUpperCase(); if (!RUTAS[routeKey]) routeKey = RUTA_DEF; geom = route.build(routeKey); }
      const fillMat = new THREE.MeshBasicMaterial({ color: FILL, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, clippingPlanes: CLIP });
      const fill = new THREE.Mesh(geom, fillMat);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geom, 30), new THREE.LineBasicMaterial({ color: 0xf2f2f2, transparent: true, clippingPlanes: CLIP }));
      const iri = new THREE.Mesh(geom, iriMaterial()); iri.visible = false; iri.material.clippingPlanes = CLIP;
      const cap = new THREE.Mesh(geom, capMat); cap.visible = false; // cara de corte rayada (solo con el corte activo)
      const pivot = new THREE.Group(); pivot.rotation.z = THREE.MathUtils.degToRad(p.rot); pivot.add(cap, fill, edges, iri);
      let decal = null;
      if (p.proc === 'tapa') {
        decal = new THREE.Mesh(new THREE.PlaneGeometry(95.9, 95.9), new THREE.MeshBasicMaterial({ map: engr.tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, clippingPlanes: CLIP }));
        decal.position.z = 3.01; pivot.add(decal);
      }
      // contorno (silueta) para piezas redondas
      let hull = null;
      if (['medalla', 'gomas', 'tornillo'].includes(p.proc)) {
        hull = new THREE.Mesh(geom, new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, clipping: true, clippingPlanes: CLIP, uniforms: { opacity: { value: 1 }, w: { value: 0.5 } },
          vertexShader: 'uniform float w;\n#include <clipping_planes_pars_vertex>\nvoid main(){ vec3 p = position + normal * w; vec4 mvPosition = modelViewMatrix * vec4(p,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <clipping_planes_vertex>\n}',
          fragmentShader: 'uniform float opacity;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\ngl_FragColor = vec4(vec3(0.95), opacity); }' }));
        pivot.add(hull);
      }
      const c = geom.boundingBox.getCenter(new THREE.Vector3());
      const cR = c.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), pivot.rotation.z);
      pivot.position.copy(cR).negate();
      const spinner = new THREE.Group(); spinner.position.copy(cR); spinner.add(pivot);
      const g = new THREE.Group(); g.add(spinner); root.add(g);
      fill.userData.idx = i; iri.userData.idx = i;
      const bbx = geom.boundingBox, cRoot = []; // esquinas de la caja de la pieza en el sistema del conjunto (para el encuadre)
      for (let k = 0; k < 8; k++) cRoot.push(new THREE.Vector3(k & 1 ? bbx.max.x : bbx.min.x, k & 2 ? bbx.max.y : bbx.min.y, k & 4 ? bbx.max.z : bbx.min.z).applyAxisAngle(new THREE.Vector3(0, 0, 1), pivot.rotation.z));
      parts.push({ ...p, route, routeKey, idx: i, g, spinner, pivot, fill, edges, iri, cap, cRoot, decal, hull, bb: geom.boundingBox.clone(), cR, size: geom.boundingBox.getSize(new THREE.Vector3()).length(), vis: 1, hov: 0 });
    }
  }

  // ---------- Disposición ----------
  const AX = new THREE.Vector3(0, 0, 1);
  function localPos(p, e) { return new THREE.Vector3(p.at[0] - CENTRO.x, p.at[1] - CENTRO.y, p.at[2] - CENTRO.z + p.off * e); }
  function spanMid(e) { let lo = 1e9, hi = -1e9; for (const p of parts) { const z = p.at[2] - CENTRO.z + p.off * e; const r = Math.abs(p.rot) === 90 ? 0 : 0; lo = Math.min(lo, z + p.bb.min.z); hi = Math.max(hi, z + p.bb.max.z); } return (lo + hi) / 2 + r0(); }
  const r0 = () => 0;
  let W = 1, H = 1, zoomFit = 1, zoom = 1, viewTarget = new THREE.Vector3(), viewCur = new THREE.Vector3(), zoomInit = false;
  let camInit = false, camZ = 1, camX = 0, camY = 0; // encuadre automático (suavizado)
  function resize() {
    const r = stage.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2; camera.updateProjectionMatrix();
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    zoomInit = false; camInit = false;
  }
  new ResizeObserver(resize).observe(stage);
  const narrow = () => W < 640;
  function margins() { // espacio reservado: arriba etiquetas, abajo etiquetas + barra
    const bar = $('.tcx-bar').getBoundingClientRect().height || 56;
    return narrow() ? { t: 40, b: bar + 40, l: 40, r: 40 } : { t: 56, b: bar + 64, l: 170, r: 170 };
  }
  camera.position.copy(ISO).multiplyScalar(1000); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  const tmpV = new THREE.Vector3(), box = new THREE.Box3();
  function viewBounds(pred) { // límites en coordenadas de vista (mm) de las piezas que cumplen pred
    camera.updateMatrixWorld(); root.updateMatrixWorld(true);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const inv = camera.matrixWorldInverse;
    for (const p of parts) { if (!pred(p)) continue; const b = p.bb; const m = p.pivot.matrixWorld;
      for (let k = 0; k < 8; k++) { tmpV.set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(m).applyMatrix4(inv); x0 = Math.min(x0, tmpV.x); x1 = Math.max(x1, tmpV.x); y0 = Math.min(y0, tmpV.y); y1 = Math.max(y1, tmpV.y); } }
    return { x0, x1, y0, y1 };
  }
  function fitFor(b, fill) {
    const m = margins(); const aw = W - m.l - m.r, ah = H - m.t - m.b;
    const z = Math.min(aw / Math.max(1, b.x1 - b.x0), ah / Math.max(1, b.y1 - b.y0)) * fill;
    const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    const offY = (m.b - m.t) / 2 / z; // desplaza el centro hacia arriba por la barra inferior
    return { z, cx, cy: cy - offY };
  }

  // ---------- Controles ----------
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function setEx(v, fromSlider) { state.ex = Math.max(0, Math.min(1, v)); if (state.ex < 1 && state.labelsOn) hideLabels(); }
  function animateTo(to, dur = 1100) { state.tween = { from: state.ex, to, t0: performance.now(), dur }; }
  slider.addEventListener('input', () => { state.tween = null; setEx(slider.value / 100, true); });
  // Deslizador de despiece controlado con eventos de puntero (ratón, táctil y lápiz): en iOS Safari el <input type=range>
  // solo se mueve si se agarra justo el punto; aquí cualquier toque o arrastre sobre la barra fija el valor.
  let slId = null;
  const slFromX = x => {
    const r = slider.getBoundingClientRect(), th = 14; // el centro del punto recorre el ancho menos su diámetro
    const w = Math.max(1, r.width - th);
    return Math.round(Math.max(0, Math.min(1, (x - r.left - th / 2) / w)) * 100);
  };
  const slSet = x => { const v = slFromX(x); if (String(v) !== slider.value || state.tween) { slider.value = v; state.tween = null; setEx(v / 100, true); } slider.style.setProperty('--p', v + '%'); };
  slider.addEventListener('pointerdown', ev => {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    slId = ev.pointerId; state.dragging = true;
    try { slider.setPointerCapture(ev.pointerId); } catch (e) {}
    slSet(ev.clientX); ev.preventDefault();
  });
  slider.addEventListener('pointermove', ev => { if (slId !== null && ev.pointerId === slId) { slSet(ev.clientX); ev.preventDefault(); } });
  const slEnd = ev => { if (slId !== null && (!ev || ev.pointerId === undefined || ev.pointerId === slId)) { slId = null; state.dragging = false; } };
  slider.addEventListener('pointerup', slEnd);
  slider.addEventListener('pointercancel', slEnd);
  slider.addEventListener('lostpointercapture', slEnd);
  addEventListener('pointerup', () => { if (slId === null) state.dragging = false; });
  btn.addEventListener('click', () => { if (state.focus >= 0) unisolate(); const to = (state.tween ? state.tween.to : state.ex) > 0.5 ? 0 : 1; if (to === 0) hideLabels(); animateTo(to); });

  function hideLabels() { state.labelsOn = false; labelsEl.classList.remove('on'); svg.classList.remove('on'); }

  // corte (sin botón; se conserva para uso por código)
  function setCut(on) { state.cutOn = !!on; host.classList.toggle('tcx-cut', state.cutOn); }
  state.setCut = setCut;

  // ---------- Hover / selección ----------
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(ev) {
    const r = canvas.getBoundingClientRect(); ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(parts.filter(p => p.g.visible).map(p => p.fill), false);
    return hits.length ? hits[0].object.userData.idx : -1;
  }
  const canHover = () => state.focus < 0 && state.fT < 0.01 && state.ex > 0.6 && !state.tween;
  let drag = null;
  // Rotación 360° con ratón, dedo o lápiz (eventos de puntero). Un toque sin arrastre sigue funcionando como antes (despiezar / aislar pieza).
  const ORB_K = 0.011; // rad por píxel (~0,63°/px): una vuelta completa en ~570 px
  let od = null, orbSuppressClick = false;
  function orbCursor() { canvas.classList.toggle('tcx-grabbing', !!od && od.moved || !!drag); }
  canvas.addEventListener('pointermove', ev => {
    if (drag) { const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y; drag.x = ev.clientX; drag.y = ev.clientY; state.userSpun = true; spinBy(dx, dy); return; }
    if (od && ev.pointerId === od.id) {
      const dx = ev.clientX - od.x, dy = ev.clientY - od.y;
      od.travel += Math.hypot(dx, dy);
      if (!od.moved && od.travel > (ev.pointerType === 'touch' ? 7 : 4)) { od.moved = true; orb.moved = true; orb.vAz = 0; orb.vEl = 0; setHover(-1); orbCursor(); }
      if (od.moved) {
        // el trofeo sigue al dedo: arrastrar a la derecha lo gira hacia la derecha; arrastrar hacia abajo enseña la tapa
        const dAz = -dx * ORB_K, dEl = dy * ORB_K, now = performance.now(), dtm = Math.max(8, now - od.t) / 1000;
        orb.az += dAz; orb.el += dEl; orbClampEl();
        orb.vAz = orb.vAz * 0.25 + (dAz / dtm) * 0.75; orb.vEl = orb.vEl * 0.25 + (dEl / dtm) * 0.75;
        od.x = ev.clientX; od.y = ev.clientY; od.t = now;
        if (ev.cancelable) ev.preventDefault();
      }
      return;
    }
    if (ev.pointerType === 'touch') return;
    const i = canHover() ? pick(ev) : -1; setHover(i);
  });
  canvas.addEventListener('pointerleave', () => { if (!drag) setHover(-1); });
  canvas.addEventListener('pointerdown', ev => {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    orbSuppressClick = false;
    if (state.focus >= 0) { drag = { x: ev.clientX, y: ev.clientY, moved: 0 }; try { canvas.setPointerCapture(ev.pointerId); } catch (e) {} orbCursor(); return; }
    drag = null; state.down = { x: ev.clientX, y: ev.clientY };
    if (od) return; // un segundo dedo no toma el control
    od = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, sx: ev.clientX, sy: ev.clientY, t: performance.now(), travel: 0, moved: false };
    orb.active = true; orb.vAz = 0; orb.vEl = 0; // al tocar se frena la inercia
    try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
  });
  const orbEnd = (ev, cancel) => {
    if (!od || (ev && ev.pointerId !== undefined && ev.pointerId !== od.id)) return;
    const wasMoved = od.moved;
    if (wasMoved) {
      // si el dedo se quedó quieto antes de soltar, no hay lanzamiento
      if (cancel || performance.now() - od.t > 90) { orb.vAz = 0; orb.vEl = 0; }
      const lim = 7; orb.vAz = Math.max(-lim, Math.min(lim, orb.vAz)); orb.vEl = Math.max(-lim, Math.min(lim, orb.vEl));
      orbSuppressClick = true;
    }
    od = null; orb.active = false; orbCursor();
  };
  canvas.addEventListener('pointerup', ev => { if (drag) { drag = null; orbCursor(); return; } orbEnd(ev, false); });
  canvas.addEventListener('pointercancel', ev => { if (drag) { drag = null; orbCursor(); } orbEnd(ev, true); });
  canvas.addEventListener('lostpointercapture', ev => { orbEnd(ev, false); });
  canvas.addEventListener('pointerup', ev => {
    if (orbSuppressClick) { orbSuppressClick = false; return; }
    if (!state.down || Math.hypot(ev.clientX - state.down.x, ev.clientY - state.down.y) > 6) return;
    if (state.focus >= 0) return;
    if (state.ex > 0.6 && !state.tween) { const i = pick(ev); if (i >= 0) isolate(i); }
    else if (state.ex < 0.05 && pick(ev) >= 0) animateTo(1);
  });
  function setHover(i) {
    if (state.hover === i) return; state.hover = i;
    canvas.style.cursor = i >= 0 ? 'pointer' : '';
    labelsEl.querySelectorAll('.tcx-lb').forEach((l, k) => l.classList.toggle('hl', k === i));
  }
  $('.tcx-back').addEventListener('click', () => unisolate());
  $('.tcx-prev').addEventListener('click', () => isolate((state.focus - 1 + PIEZAS.length) % PIEZAS.length));
  $('.tcx-next').addEventListener('click', () => isolate((state.focus + 1) % PIEZAS.length));
  addEventListener('keydown', ev => {
    if (state.focus < 0) return; const tag = (ev.target && ev.target.tagName) || '';
    if (/INPUT|SELECT|TEXTAREA/.test(tag)) { if (ev.key === 'Escape') ev.target.blur(); return; }
    if (ev.key === 'Escape') unisolate();
    else if (ev.key === 'ArrowRight') isolate((state.focus + 1) % PIEZAS.length);
    else if (ev.key === 'ArrowLeft') isolate((state.focus - 1 + PIEZAS.length) % PIEZAS.length);
  });

  const qSpin = new THREE.Quaternion(), qTmp = new THREE.Quaternion();
  function spinBy(dx, dy) {
    const p = parts[state.focus]; if (!p) return;
    camera.updateMatrixWorld(); const cr = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), cu = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    const toLocal = new THREE.Quaternion(); p.g.getWorldQuaternion(toLocal).invert();
    const ay = cu.applyQuaternion(toLocal).normalize(), ax = cr.applyQuaternion(toLocal).normalize();
    qTmp.setFromAxisAngle(ay, dx * 0.012); p.spinner.quaternion.premultiply(qTmp);
    qTmp.setFromAxisAngle(ax, dy * 0.012); p.spinner.quaternion.premultiply(qTmp);
  }
  function presentQ(p) { // pose de presentación al aislar
    if (p.id !== 'TAPA') return new THREE.Quaternion();
    // la tapa: cara del grabado inclinada hacia la cámara y texto legible (derecha = derecha de pantalla)
    camera.updateMatrixWorld();
    const rq = root.quaternion.clone().invert();
    const cr = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).applyQuaternion(rq);
    const cu = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1).applyQuaternion(rq);
    const cz = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 2).applyQuaternion(rq);
    const n = cz.clone().multiplyScalar(0.84).addScaledVector(cu, 0.54).normalize();
    const u = new THREE.Vector3().crossVectors(n, cr).normalize(), r = new THREE.Vector3().crossVectors(u, n).normalize();
    const rl = new THREE.Vector3(0, 1, 0), ul = new THREE.Vector3(-1, 0, 0), nl = new THREE.Vector3(0, 0, 1); // ejes del texto de la tapa (rot 90) en el STEP
    const Mt = new THREE.Matrix4().makeBasis(r, u, n), Ml = new THREE.Matrix4().makeBasis(rl, ul, nl);
    return new THREE.Quaternion().setFromRotationMatrix(Mt.multiply(Ml.invert()));
  }
  function isolate(i) {
    state.userSpun = false;
    if (i < 0 || i >= PIEZAS.length) return;
    const prev = state.focus;
    if (prev >= 0 && prev !== i) parts[prev] && parts[prev].spinner.quaternion.identity();
    state.focus = i; state.fTarget = 1; if (prev < 0) state.fT = Math.min(state.fT, 0.0001);
    setCut(false);
    if (state.ex < 1) { state.tween = null; state.ex = 1; }
    hideLabels(); setHover(-1);
    host.classList.add('tcx-iso');
    const p = PIEZAS[i];
    $('.tcx-part').hidden = false;
    $('.tcx-pn').textContent = pad(i + 1); $('.tcx-pname').textContent = p.nombre; $('.tcx-pov').textContent = p.overview;
    host.classList.toggle('tcx-lid', i === 0);
    canvas.style.cursor = 'grab'; canvas.style.touchAction = 'none';
    engr.draw(null, 'iri');
    emit('tcx:part', { index: i, id: p.id });
  }
  function unisolate() {
    if (state.focus < 0) return;
    state.fTarget = 0; host.classList.remove('tcx-iso', 'tcx-lid');
    $('.tcx-part').hidden = true; canvas.style.cursor = ''; canvas.style.touchAction = '';
    state.ex = 1; state.tween = null;
    engr.draw(null, 'line');
    emit('tcx:part', { index: -1 });
  }
  function emit(n, d) { host.dispatchEvent(new CustomEvent(n, { detail: d, bubbles: true })); }

  // ---------- Grabado: lee los campos del configurador ----------
  function readConfig() {
    const q = s => config && config.querySelector(s);
    const val = (el, d) => (el && el.value.trim()) || (el && el.placeholder) || d;
    const r = config && (config.querySelector('[data-tcx-race]:checked') || config.querySelector('[data-tcx-race]'));
    const d = engr.get();
    return { name: val(q('[data-tcx-name]'), d.name), year: val(q('[data-tcx-year]'), d.year), time: val(q('[data-tcx-time]'), d.time), race: r ? (r.dataset.race || r.value) : d.race };
  }
  function setRoute(key) { // cambia el recorrido de la cara frontal al elegir maratón (cuerpo en el despiece y aislado)
    const b = parts.find(q => q.id === 'CUERPO'); if (!b || !b.route) return;
    key = String(key || '').toUpperCase(); if (!RUTAS[key]) key = RUTA_DEF; if (b.routeKey === key) return;
    const g = b.route.build(key), old = b.fill.geometry;
    b.fill.geometry = g; b.iri.geometry = g; b.cap.geometry = g;
    b.edges.geometry.dispose(); b.edges.geometry = new THREE.EdgesGeometry(g, 30); b.routeKey = key;
    emit('tcx:ruta', { race: key });
  }
  function updEngraving() { const c = readConfig(); setRoute(c.race); engr.draw(c, state.focus >= 0 ? 'iri' : 'line'); }
  if (config) { config.addEventListener('input', () => setTimeout(updEngraving, 0)); config.addEventListener('change', updEngraving);
    config.addEventListener('focusin', ev => { if (state.ready && !narrow() && state.focus !== 0 && ev.target.matches && ev.target.matches('[data-tcx-name],[data-tcx-time],[data-tcx-year]')) isolate(0); }); }
  // El navegador restaura la maratón elegida (recarga / volver atrás) después de arrancar el visor: resincroniza grabado y recorrido
  ['load', 'pageshow'].forEach(n => window.addEventListener(n, () => { updEngraving(); setTimeout(updEngraving, 250); setTimeout(updEngraving, 1000); }));
  state.setEngraving = d => { engr.draw(Object.assign({}, engr.get(), d)); };
  if (document.fonts && document.fonts.load) document.fonts.load('400 20px "JetBrains Mono"').then(updEngraving).catch(() => {});

  // ---------- Etiquetas ----------
  const lbls = PIEZAS.map((p, i) => { const d = document.createElement('div'); d.className = 'tcx-lb'; d.innerHTML = `<span>${pad(i + 1)}</span><b>${p.nombre}</b>`; d.addEventListener('click', () => isolate(i)); d.addEventListener('pointerenter', () => canHover() && setHover(i)); d.addEventListener('pointerleave', () => setHover(-1)); labelsEl.appendChild(d); return d; });
  const lines = PIEZAS.map(() => { const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); svg.appendChild(l); return l; });
  const dots = PIEZAS.map(() => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', '2'); svg.appendChild(c); return c; });
  function project(v) { v.project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
  function layoutLabels() { // etiquetas a los lados (columnas), con línea punteada hasta la pieza; sin cruces
    const m = margins(), nr = narrow();
    const items = []; let X0 = 1e9, X1 = -1e9;
    parts.forEach((p, i) => {
      const b = p.bb, mw = p.pivot.matrixWorld; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (let k = 0; k < 8; k++) { tmpV.set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(mw); const [sx, sy] = project(tmpV); x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
      X0 = Math.min(X0, x0); X1 = Math.max(X1, x1);
      items.push({ i, x0, x1, ay: (y0 + y1) / 2, right: i % 2 === 0 });
    });
    host.classList.toggle('tcx-narrow', nr);
    const gap = nr ? 16 : 46, lh = nr ? 20 : 24;
    const colR = Math.min(W - (nr ? 6 : 24), X1 + gap), colL = Math.max(nr ? 6 : 24, X0 - gap);
    const top = nr ? 40 : 46, bot = H - m.b + (nr ? 24 : 30);
    for (const right of [true, false]) {
      const col = items.filter(it => it.right === right).sort((a, b) => a.ay - b.ay);
      col.forEach(it => { it.ly = Math.max(top, it.ay); });
      for (let k = 1; k < col.length; k++) col[k].ly = Math.max(col[k].ly, col[k - 1].ly + lh);
      for (let k = col.length - 1; k >= 0; k--) { const mx = k === col.length - 1 ? bot : col[k + 1].ly - lh; if (col[k].ly > mx) col[k].ly = mx; }
      for (const it of col) {
        const el = lbls[it.i], l = lines[it.i];
        const lx = right ? colR : colL;
        el.style.transform = `translate(${lx}px, ${it.ly}px) translate(${right ? '0' : '-100%'}, -50%)`;
        const ins = Math.min(8, (it.x1 - it.x0) * 0.2), ax = right ? it.x1 - ins : it.x0 + ins; // ancla sobre la pieza
        l.setAttribute('x1', right ? lx - 6 : lx + 6); l.setAttribute('y1', it.ly); l.setAttribute('x2', ax); l.setAttribute('y2', it.ay);
        dots[it.i].setAttribute('cx', ax); dots[it.i].setAttribute('cy', it.ay);
      }
    }
  }

  // ---------- Bucle ----------
  let last = performance.now();
  function damp(a, b, k, dt) { return a + (b - a) * (1 - Math.exp(-k * dt)); }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; U_TIME.value = now / 1000;
    if (state.tween) { const t = Math.min(1, (now - state.tween.t0) / state.tween.dur); state.ex = state.tween.from + (state.tween.to - state.tween.from) * easeOut(t); if (t >= 1) { state.ex = state.tween.to; state.tween = null; } }
    const e = state.ex;
    slider.value = Math.round(e * 100); slider.style.setProperty('--p', (e * 100) + '%');
    const target = state.tween ? state.tween.to : e;
    btnTxt.textContent = target > 0.5 ? 'Montar' : 'Despiezar';
    btn.classList.toggle('on', target > 0.5);
    // etiquetas: aparecen al 100 % y se van en cuanto empieza el montaje
    const want = e >= 0.999 && !state.tween && state.focus < 0 && state.fT < 0.02 && !state.dragging;
    if (want && !state.labelsOn) { state.labelsOn = true; labelsEl.classList.add('on'); svg.classList.add('on'); }
    if (!want && state.labelsOn && (e < 0.999 || state.focus >= 0 || state.tween)) hideLabels();

    state.cutT = damp(state.cutT, state.cutOn ? 1 : 0, 6, dt); if (Math.abs(state.cutT - (state.cutOn ? 1 : 0)) < 0.002) state.cutT = state.cutOn ? 1 : 0;
    const cutK = easeIO(state.cutT); cutPlane.constant = CUT_OFF + (CUT_X - CUT_OFF) * cutK;
    state.fT = damp(state.fT, state.fTarget, 5, dt); if (Math.abs(state.fT - state.fTarget) < 0.002) state.fT = state.fTarget;
    if (state.fT === 0 && state.fTarget === 0 && state.focus >= 0) { parts[state.focus].spinner.quaternion.identity(); state.focus = -1; }
    const f = easeIO(state.fT);

    // centrado del conjunto a lo largo del eje
    const mid = midFull(); // centro fijo (el del despiece al 100 %): el suelo no se mueve
    ground.position.set(0, 0, GROUND_Z - mid - 0.05); shadow.material.uniforms.opacity.value = 1 - easeIO(state.fT); ground.visible = state.fT < 0.995;
    parts.forEach((p, i) => {
      const lp = localPos(p, e); lp.z -= mid;
      const isF = i === state.focus;
      if (isF) { const t = new THREE.Vector3(0, 0, 0).sub(p.cR); p.g.position.copy(lp).lerp(t, f);
        if (state.fTarget === 0) p.spinner.quaternion.slerp(qSpin.identity(), 1 - Math.exp(-6 * dt));
        else if (!state.userSpun) p.spinner.quaternion.slerp(presentQ(p), 1 - Math.exp(-5 * dt)); }
      else p.g.position.copy(lp);
      const vis = state.focus < 0 ? 1 : (isF ? 1 : 1 - f); p.vis = vis; p.g.visible = vis > 0.01;
      const hovered = state.hover === i;
      p.hov = damp(p.hov, hovered ? 1 : 0, 10, dt); // ≈300 ms
      const iriA = isF ? Math.max(f, p.hov) : p.hov;
      p.iri.visible = iriA > 0.01 && vis > 0.01; p.iri.material.uniforms.opacity.value = iriA * vis;
      p.fill.material.opacity = vis * (1 - iriA * 0.999); p.fill.visible = p.fill.material.opacity > 0.01;
      p.edges.material.opacity = vis * (0.88 - iriA * 0.55);
      if (p.hull) p.hull.material.uniforms.opacity.value = vis * (1 - iriA) * 0.9, p.hull.visible = vis * (1 - iriA) > 0.02, p.hull.material.uniforms.w.value = 0.9 / Math.max(0.2, zoom);
      if (p.decal) p.decal.material.opacity = vis;
      p.cap.visible = cutK > 0.001 && vis > 0.5;
    });
    if (state.focus >= 0 && f > 0.5 && engrMode !== 'iri') { engrMode = 'iri'; engr.draw(null, 'iri'); }
    if ((state.focus < 0 || f < 0.5) && engrMode !== 'line' && state.fTarget === 0) { engrMode = 'line'; engr.draw(null, 'line'); }

    // guías discontinuas entre esquinas (tapa-cuerpo-base) y eje central
    if (parts.length) {
      const pos = guideGeo.attributes.position.array; let k = 0;
      const push = (a, b) => { pos[k++] = a[0]; pos[k++] = a[1]; pos[k++] = a[2]; pos[k++] = b[0]; pos[k++] = b[1]; pos[k++] = b[2]; };
      const z = id => { const p = parts.find(q => q.id === id); return p.at[2] - CENTRO.z + p.off * e - mid; };
      const zT = z('TAPA'), zC = z('CUERPO'), zB = z('BASE');
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        push([sx * 50, sy * 50, zT], [sx * 50, sy * 50, zC + 100]); // verticales puras por las esquinas del cubo (antes iban de la esquina de la tapa a la del cuerpo y de ahí a la de la base: quiebros que parecían curvas)
        push([sx * 50, sy * 50, zC], [sx * 50, sy * 50, zB + 15.1]);
      }
      push([0, 0, z('GOMAS')], [0, 0, zT + 18]);
      guideGeo.attributes.position.needsUpdate = true; guideGeo.setDrawRange(0, k / 3); guides.computeLineDistances();
      guideMat.opacity = Math.max(0, Math.min(1, (e - 0.15) / 0.5)) * 0.32 * (1 - f); guides.visible = guideMat.opacity > 0.01;
    }

    // cámara isométrica fija (sin inclinación); encuadre automático: el conjunto, montado o despiezado, siempre cabe.
    // El zoom y el centro siguen al despiece (botón o deslizador) con un suavizado corto; al aislar se ajusta a la pieza.
    // rotación 360°: inercia con frenado suave al soltar
    if (!orb.active) {
      if (Math.abs(orb.vAz) > 1e-3 || Math.abs(orb.vEl) > 1e-3) {
        orb.az += orb.vAz * dt; orb.el += orb.vEl * dt; orbClampEl();
        const dec = Math.exp(-3.4 * dt); orb.vAz *= dec; orb.vEl *= dec;
        if (Math.abs(orb.vAz) <= 1e-3) orb.vAz = 0; if (Math.abs(orb.vEl) <= 1e-3) orb.vEl = 0;
      }
    }
    orbUpdateDir();
    root.updateMatrixWorld(true);
    if (parts.length) {
      camera.up.set(0, 1, 0); if (ROLL) camera.up.applyAxisAngle(orbDir, -THREE.MathUtils.degToRad(ROLL));
      camera.position.copy(orbDir).multiplyScalar(1000); camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      const cr = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), cu = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
      const rm = root.matrixWorld; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const p of parts) { const lp = localPos(p, e); lp.z -= mid;
        for (const c of p.cRoot) { tmpV.copy(c).add(lp).applyMatrix4(rm); const sx = tmpV.dot(cr), sy = tmpV.dot(cu); if (sx < x0) x0 = sx; if (sx > x1) x1 = sx; if (sy < y0) y0 = sy; if (sy > y1) y1 = sy; } }
      const m = margins(), aw = W - m.l - m.r, ah = H - m.t - m.b;
      const fillE = (narrow() ? 0.8 : 0.74) + ((narrow() ? 0.9 : 0.94) - (narrow() ? 0.8 : 0.74)) * e; // montado: algo de aire; despiezado: igual que antes
      const zA = Math.min(aw / Math.max(1, x1 - x0), ah / Math.max(1, y1 - y0)) * fillE;
      const cxA = (x0 + x1) / 2, cyA = (y0 + y1) / 2 - (m.b - m.t) / 2 / zA;
      if (!camInit) { camZ = zA; camX = cxA; camY = cyA; camInit = true; }
      else { const k = 9; camZ = damp(camZ, zA, k, dt); camX = damp(camX, cxA, k, dt); camY = damp(camY, cyA, k, dt); }
      let zT = camZ, cx = camX, cy = camY;
      if (state.focus >= 0) { const pf = parts[state.focus]; const s = Math.max(30, pf.size); const zF = Math.min(aw, ah) / s * (narrow() ? 0.9 : 0.78); zT = camZ + (zF - camZ) * f; cx = camX * (1 - f); cy = camY * (1 - f) + (-(narrow() ? 20 : 30) / zF) * f; }
      zoom = zT;
      camera.zoom = zoom; camera.updateProjectionMatrix();
      viewTarget.copy(cr).multiplyScalar(cx).addScaledVector(cu, cy);
      camera.position.copy(viewTarget).addScaledVector(orbDir, 1000); camera.lookAt(viewTarget); camera.updateMatrixWorld();
    }
    renderer.render(scene, camera);
    if (state.labelsOn || labelsEl.classList.contains('on')) layoutLabels();
    requestAnimationFrame(frame);
  }
  let engrMode = 'line';
  function midFull() { let lo = 1e9, hi = -1e9; for (const p of parts) { const z = p.at[2] - CENTRO.z + p.off; lo = Math.min(lo, z + p.bb.min.z); hi = Math.max(hi, z + p.bb.max.z); } return parts.length ? (lo + hi) / 2 : 0; }

  (async () => {
    resize();
    try { await load(); } catch (err) { console.error(err); noGL('No se han podido cargar las piezas.'); return; }
    updEngraving();
    host.classList.add('tcx-ready'); state.ready = true;
    const q = new URLSearchParams(location.search);
    if (q.has('x')) state.ex = Math.max(0, Math.min(1, parseFloat(q.get('x')) / 100));
    if (q.has('pieza')) isolate(parseInt(q.get('pieza'), 10) - 1);
    requestAnimationFrame(frame);
  })();
  state.isolate = isolate; state.unisolate = unisolate; state.animateTo = animateTo;
  state.orbit = () => ({ az: orb.az, el: orb.el, az0: AZ0, el0: EL0, vAz: orb.vAz, vEl: orb.vEl });
  state.setOrbit = (a, e) => { orb.az = AZ0 + a; orb.el = Math.max(EL_MIN, Math.min(EL_MAX, EL0 + e)); orb.vAz = 0; orb.vEl = 0; };
  state.setX = v => { state.tween = null; setEx(v); };
  return state;
}

window.TCX = { mount, PIEZAS };
function auto() { document.querySelectorAll('[data-tcx-mount]').forEach(el => mount(el)); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
