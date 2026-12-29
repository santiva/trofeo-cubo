import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// ---------- Datos (todos de los correos con Easoon y de los STEP V07) ----------
const FUENTE_MED = 'https://www.ebay.at/itm/206589655833';
const PIEZAS = [
  { id: 'PATAS', nombre: 'Anti-slip feet', archivo: 'sin CAD · alojamientos de BASE V07',
    subtitulo: '4 round feet on the underside of the base',
    spec: '4 × Ø17 mm · goma',
    overview: 'Four round feet, one in each recessed circle on the underside of the base, so the cube does not slip. The diameter comes from the recesses in the drawing (Ø17 mm, 0.2 mm deep). The real thickness of the rubber is not defined: here they are drawn 1.2 mm thick (1 mm protrudes).',
    specs: [['Dimensions', 'Ø17 mm (recess) · thickness not defined'], ['Material', 'Rubber · not defined'], ['Colour', 'Not defined (drawn dark grey)']],
    rot: 0, at: [50, 50, -5.1], explode: -95, synthetic: 'patas' },
  { id: 'IMAN_BASE', nombre: 'Base magnet', archivo: 'sin CAD · ranura de BASE V07',
    subtitulo: 'Magnet seated in the central slot of the base',
    spec: 'Slot 30.4 × 5.4 × 13 mm',
    overview: 'Magnet set in the central slot of the base, which opens on the underside. It attracts the U-piece magnet through the 2.1 mm of material above the slot, so the medal goes in and out without tools. It is drawn filling the slot; the real magnet dimensions are not defined.',
    specs: [['Recess', '30.4 × 5.4 × 13 mm (drawing)'], ['Magnet', 'Dimensions not defined'], ['Type / strength', 'Not defined']],
    rot: 90, at: [50, 50, -4.0], explode: -60, synthetic: 'imanBase' },
  { id: 'BASE_V07_IMANES', nombre: 'Base', archivo: 'BASE V07_IMANES.step',
    subtitulo: 'Black base · smooth top face',
    spec: 'Matte black · magnets',
    overview: 'Closes the cube at the bottom. The smooth face goes on top, engraved 0.5 mm with «Verified official finish time»; the face with the 4 circles and the magnet slot goes underneath. The 93.7 mm flange enters 11 mm into the body, up to the inner step, and the 84 mm plateau protrudes 4.1 mm below the body (it is not flush).',
    specs: [['Dimensions', '93,7 × 93,7 × 15,1 mm'], ['Finish', 'Matte black'], ['Material', 'Not defined']],
    rot: 90, at: [50, 50, -4.1], explode: -30 },
  { id: 'U_V07', nombre: 'U-piece', archivo: 'U_V07.step',
    subtitulo: 'Medal holder · «MAJOR SERIES»',
    spec: 'Matte black',
    overview: 'U-shaped channel that sits on the smooth face of the base. It holds a magnet inside and receives the medal. The walls are 1 mm thick and the gap is 5.4 mm. The back wall has a Ø6.35 mm through hole for the screw that presses the medal against the front wall, where «MAJOR SERIES» is engraved.',
    specs: [['Dimensions', '30 × 7,4 × 14 mm'], ['Finish', 'Matte black'], ['Material', 'Not defined']],
    rot: 90, at: [50, 50, 11.0], explode: 0 },
  { id: 'IMAN_U', nombre: 'U-piece magnet', archivo: 'sin CAD',
    subtitulo: 'Magnet inside the U-piece channel',
    spec: 'Dimensions not defined',
    overview: 'Magnet inside the U-piece that attracts the base magnet. The U-piece drawing has no recess for it (the bottom is solid, 1 mm), so here it is drawn as a 3 mm plate resting on the bottom of the channel. Real dimensions and position not defined.',
    specs: [['Channel gap', '30 × 5.4 mm, open at the ends (drawing)'], ['Magnet', 'Dimensions not defined (drawn 28 × 5.2 × 3)'], ['Type / strength', 'Not defined']],
    rot: 90, at: [50, 50, 12.0], explode: 22, synthetic: 'imanU' },
  { id: 'TORNILLO', nombre: 'Set screw', archivo: 'sin CAD · agujero de U V07',
    subtitulo: 'Flat point · presses the medal',
    spec: 'Ø6.35 mm (hole)',
    overview: 'Flat-point screw that enters through the hole in the back wall of the U-piece and pushes the medal against the front wall. The hole in the drawing is Ø6.35 mm (1/4"), so the screw is drawn Ø6 mm and 6 mm long. The real thread size and length are not defined.',
    specs: [['Hole', 'Ø6.35 mm, centred 9 mm from the bottom (drawing)'], ['Type', 'Flat-point set screw'], ['Thread / length', 'Not defined']],
    rot: 0, at: [50, 50, 20.0], explode: 0, explodeX: -28, synthetic: 'tornillo' },
  { id: 'MEDALLA', nombre: 'Medal', archivo: 'sin CAD · BMW Berlin Marathon 2026',
    subtitulo: 'Finisher medal from a World Marathon Major',
    spec: 'Ø80 mm · Berlin 2026',
    overview: 'This is where the finisher medal is kept. The BMW Berlin Marathon 2026 medal is shown as an example: Ø80 mm and 140 g (source below). The thickness, about 4 mm, is approximate. The shape is simplified to a disc with the ribbon slot on top, and the colour is illustrative only. It fits in the 5.4 mm gap of the U-piece and leaves 2 mm to the lid.',
    fuente: FUENTE_MED,
    specs: [['Diameter', '80 mm (source)'], ['Thickness', '≈4 mm (approx., from weight)'], ['Weight', '140 g (source)']],
    rot: 0, at: [50, 50, 15.0], explode: 30, synthetic: 'medalla' },
  { id: 'CUERPO_V07_IMANES', nombre: 'Body', archivo: 'CUERPO V07_IMANES.step',
    subtitulo: 'Hollow cube with the engraved route',
    spec: 'Anodised aluminium 6061',
    overview: 'A 100 mm cube, open at the top and bottom, that covers the medal. CNC machined and anodised silver. One face carries the marathon route engraved 0.5 mm deep (Berlin in the example).',
    specs: [['Dimensions', '100 × 100 × 100 mm'], ['Material', 'Aluminium 6061 · CNC'], ['Finish', 'Silver anodised · 0.5 mm engraving']],
    rot: 0, at: [50, 50, 0], explode: 140 },
  { id: 'TAPA_V07_BORDES', nombre: 'Lid', archivo: 'TAPA_V07_BORDES.step',
    subtitulo: 'Top lid with name, city and time',
    spec: 'Aluminium 6061, 0.5 mm engraving',
    overview: 'Fits into the recess at the top of the body. It carries the name, city and time engraved 0.5 mm deep (in the example, «Thomas Weber · BERLIN 2026 · 2:58:34»). Same anodising as the body.',
    specs: [['Dimensions', '95,9 × 95,9 × 3 mm'], ['Material', 'Aluminium 6061 · CNC'], ['Finish', 'Silver anodised · 0.5 mm engraving']],
    rot: 90, at: [50, 50, 97], explode: 205 },
];
const CENTRO = new THREE.Vector3(50, 50, 50); // centro del cubo montado (mm, STEP)
const MED_R = 40, MED_T = 4;

// ---------- Render ----------
const stage = document.getElementById('stage');
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dl = new THREE.DirectionalLight(0xffffff, 1.1); dl.position.set(200, 300, 150); scene.add(dl);
const dl2 = new THREE.DirectionalLight(0xffc8ff, 0.8); dl2.position.set(-250, 50, -150); scene.add(dl2);

const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
const ISO = new THREE.Vector3(1, 0.82, 1).normalize();
camera.position.copy(ISO).multiplyScalar(500);
camera.lookAt(0, 0, 0);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.enablePan = false; controls.enableZoom = true;
controls.rotateSpeed = 0.7; controls.zoomSpeed = 0.9;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
controls.enabled = true;
let returning = true, userZoom = 1, lastZoom = 1;
controls.addEventListener('start', () => { returning = false; });

// raíz: pasa de Z arriba (STEP) a Y arriba (Three) y centra el cubo en el origen
const root = new THREE.Group();
root.rotation.x = -Math.PI / 2;
scene.add(root);

// entorno "holográfico" para el material iridiscente de la pieza aislada
function holoEnv() {
  const sc = new THREE.Scene();
  const box = new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), new THREE.MeshBasicMaterial({ color: 0x101018, side: THREE.BackSide }));
  sc.add(box);
  const panel = (c, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); };
  panel(new THREE.Color(1.0, 0.25, 0.7), 4.5, 1.5, 1.5, 3, 7);     // rosa
  panel(new THREE.Color(0.2, 0.5, 1.1), -4.5, 0.5, -1, 3, 7);     // azul
  panel(new THREE.Color(1.1, 0.95, 0.2), 0.5, 4.6, -2.5, 5, 2.5);    // amarillo
  panel(new THREE.Color(0.25, 0.95, 0.8), -1.5, -1.5, 4.6, 4, 2.5);   // turquesa
  panel(new THREE.Color(0.7, 0.4, 1.1), 1.5, -4.6, -1.5, 5, 3);   // violeta
  panel(new THREE.Color(1.2, 1.2, 1.2), 0, 4.8, 3, 2, 1.5);         // blanco
  return pmrem.fromScene(sc, 0.02).texture;
}
const IRI_UNIFORMS = { uTime: { value: 0 } };
const iriMat = () => new THREE.ShaderMaterial({
  transparent: true,
  uniforms: { opacity: { value: 0 }, uTime: IRI_UNIFORMS.uTime },
  vertexShader: `
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){
      vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz;
      vec4 mv = viewMatrix * w; vV = -mv.xyz;
      vN = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform float opacity; uniform float uTime;
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    vec3 pal(float t){ // rosa -> azul -> amarillo -> turquesa
      vec3 c0=vec3(1.0,0.55,0.85), c1=vec3(0.45,0.6,1.0), c2=vec3(1.0,0.92,0.5), c3=vec3(0.5,1.0,0.9);
      t=fract(t)*4.0;
      if(t<1.0) return mix(c0,c1,t); if(t<2.0) return mix(c1,c2,t-1.0); if(t<3.0) return mix(c2,c3,t-2.0); return mix(c3,c0,t-3.0);
    }
    void main(){
      vec3 N=normalize(vN); vec3 V=normalize(vV);
      if(!gl_FrontFacing) N=-N;
      float ndv=clamp(dot(N,V),0.0,1.0);
      float t = (1.0-ndv)*0.9 + dot(vW, vec3(0.006,0.009,0.004)) + dot(N, vec3(0.18,0.32,0.11)) + uTime*0.03;
      vec3 col = pal(t);
      vec3 L=normalize(vec3(0.4,0.8,0.6));
      float dif = 0.55 + 0.45*max(dot(N,L),0.0);
      float spec = pow(max(dot(reflect(-L,N),V),0.0), 40.0);
      float fres = pow(1.0-ndv, 3.0);
      vec3 c = col*dif + vec3(1.0)*spec*0.55 + col*fres*0.35;
      gl_FragColor = vec4(c, opacity);
    }`,
});
// acabados reales (renders): aluminio anodizado plata y negro mate
const ALU = () => new THREE.MeshPhysicalMaterial({ color: 0xb4b6ba, metalness: 0.9, roughness: 0.38, envMapIntensity: 0.75, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
const NEGRO = () => new THREE.MeshPhysicalMaterial({ color: 0x18181a, metalness: 0.1, roughness: 0.78, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
const MEDAL = () => new THREE.MeshPhysicalMaterial({ color: 0xa8a8a8, metalness: 0.9, roughness: 0.35, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
const GOMA = () => new THREE.MeshPhysicalMaterial({ color: 0x2c2c2e, metalness: 0, roughness: 0.95, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
const IMAN = () => new THREE.MeshPhysicalMaterial({ color: 0x8e9196, metalness: 0.85, roughness: 0.3, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
const ACERO = () => new THREE.MeshPhysicalMaterial({ color: 0x6d7076, metalness: 0.9, roughness: 0.35, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
const ORO = () => new THREE.MeshPhysicalMaterial({ color: 0xc9a54a, metalness: 0.95, roughness: 0.3, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
const ACABADO = { PATAS: GOMA, IMAN_BASE: IMAN, BASE_V07_IMANES: NEGRO, U_V07: NEGRO, IMAN_U: IMAN, TORNILLO: ACERO, MEDALLA: ORO, CUERPO_V07_IMANES: ALU, TAPA_V07_BORDES: ALU };

let modo = 'material'; // 'material' | 'lineal'

const parts = [];
const loader = new GLTFLoader();
function b64ToBuf(b64) { const s = atob(b64); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; }

function medalGeometry() {
  // disco Ø80 × 4 con la ranura de la cinta arriba; plano YZ, grosor en X (de -1,3 a 2,7: contra la pared delantera de la U)
  const r = MED_R, t = MED_T, bev = 0.6;
  const sh = new THREE.Shape(); sh.absarc(0, 0, r - bev, 0, Math.PI * 2, false);
  const slot = new THREE.Path(); const sw = 12, sh2 = 1.8, sy = 33;
  slot.moveTo(-sw, sy - sh2); slot.lineTo(sw, sy - sh2); slot.absarc(sw, sy, sh2, -Math.PI / 2, Math.PI / 2, false);
  slot.lineTo(-sw, sy + sh2); slot.absarc(-sw, sy, sh2, Math.PI / 2, Math.PI * 1.5, false);
  sh.holes.push(slot);
  const g = new THREE.ExtrudeGeometry(sh, { depth: t - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 72 });
  g.translate(0, 0, bev); // 0..t
  g.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); // (x,y,z) -> (z,x,y)
  g.translate(-1.3, 0, r);
  return g;
}
function syntheticGeometry(kind) {
  if (kind === 'medalla') return medalGeometry();
  if (kind === 'patas') { // 4 × Ø17 × 1,2 en los círculos de la base (±32,5 mm del centro)
    const gs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => {
      const c = new THREE.CylinderGeometry(8.5, 8.5, 1.2, 48); c.rotateX(Math.PI / 2); c.translate(sx * 32.5, sy * 32.5, 0.6); return c; });
    return mergeGeometries(gs);
  }
  if (kind === 'imanBase') { const b = new THREE.BoxGeometry(30.2, 5.2, 12.8); b.translate(0, 0, 6.4); return b; }
  if (kind === 'imanU') { const b = new THREE.BoxGeometry(28, 5.2, 3); b.translate(0, 0, 1.5); return b; }
  if (kind === 'tornillo') { // eje X, de x=-1,3 (punta, contra la medalla) a x=-7,3; con hexágono interior
    const body = new THREE.CylinderGeometry(3, 3, 6, 40, 1, false); body.rotateZ(Math.PI / 2); body.translate(-4.3, 0, 0);
    const hex = new THREE.CylinderGeometry(1.6, 1.6, 0.4, 6); hex.rotateZ(Math.PI / 2); hex.translate(-7.45, 0, 0);
    const g = mergeGeometries([body.toNonIndexed(), hex.toNonIndexed()]); g.translate(0, 0, 0); return g;
  }
}

async function loadAll() {
  for (const [i, p] of PIEZAS.entries()) {
    let geom;
    if (p.synthetic) geom = syntheticGeometry(p.synthetic);
    else {
      const gltf = await loader.parseAsync(b64ToBuf(window.MODELOS[p.id]), '');
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse(o => { if (o.isMesh && !geom) { geom = o.geometry.clone(); geom.applyMatrix4(o.matrixWorld); } });
      geom.scale(1000, 1000, 1000); // GLB en metros -> mm
      if (geom.attributes.uv) geom.deleteAttribute('uv');
      geom.computeBoundingBox();
      const bb0 = geom.boundingBox;
      // centrar en XY y apoyar en z=0 (el cuerpo ya está en 0..100)
      geom.translate(-(bb0.min.x + bb0.max.x) / 2, -(bb0.min.y + bb0.max.y) / 2, -bb0.min.z);
    }
    geom.computeVertexNormals();
    geom.computeBoundingBox();
    const fill = new THREE.Mesh(geom, ACABADO[p.id]());
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geom, 28), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true }));
    const iri = new THREE.Mesh(geom, iriMat()); iri.visible = false;
    const pivot = new THREE.Group(); pivot.rotation.z = THREE.MathUtils.degToRad(p.rot); pivot.add(fill, edges, iri);
    const g = new THREE.Group(); g.add(pivot);
    root.add(g);
    fill.userData.idx = i;
    const c = geom.boundingBox.getCenter(new THREE.Vector3());
    parts.push({ ...p, idx: i, group: g, pivot, fill, edges, iri, bb: geom.boundingBox.clone(), center: c, hover: 1, vis: 1, colorMat: fill.material, lineMat: new THREE.MeshBasicMaterial({ color: 0x050505, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }) });
  }
}
function setModo(m) {
  modo = m;
  parts.forEach(p => { p.fill.material = m === 'material' ? p.colorMat : p.lineMat; });
  document.getElementById('btnModo').textContent = m === 'material' ? 'line drawing' : 'real finish';
  document.body.classList.toggle('lineal', m === 'lineal');
}

// ---------- Líneas guía discontinuas ----------
const guideMat = new THREE.LineDashedMaterial({ color: 0x8a8a8a, dashSize: 3, gapSize: 3, transparent: true, opacity: 0 });
const guideGeo = new THREE.BufferGeometry();
guideGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(2 * 3 * 40), 3));
const guides = new THREE.LineSegments(guideGeo, guideMat);
root.add(guides);

// ---------- Estado ----------
let explode = 0, explodeTarget = 0;
let focusIdx = -1;          // pieza aislada
let focusT = 0, focusTarget = 0;
let shownIdx = -1;          // pieza cuya ficha/geom está en transición
let hoverIdx = -1;
let spin = 0;

const $ = s => document.querySelector(s);
const EMBED = document.documentElement.classList.contains('embed');
const HINT0 = (EMBED ? 'tap a part to see it in 3D' : 'tap a part · drag to rotate');
const slider = $('#slider'), btn = $('#btnExplode'), counter = $('#counter');
slider.addEventListener('input', () => { explodeTarget = explode = slider.value / 100; });
btn.addEventListener('click', () => { explodeTarget = explodeTarget > 0.5 ? 0 : 1; });

// ---------- Panel ----------
const pad = n => String(n).padStart(2, '0');
function buildList() {
  const ul = $('#parts');
  ul.innerHTML = '';
  PIEZAS.forEach((p, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="n">${pad(i + 1)}</span><span class="nm">${p.nombre}</span><span class="sp">${p.spec}</span>`;
    li.addEventListener('mouseenter', () => hoverIdx = i);
    li.addEventListener('mouseleave', () => hoverIdx = -1);
    li.addEventListener('click', () => isolate(i));
    ul.appendChild(li);
  });
}
const heroEl = document.querySelector('.hero');
function showPanel(mode) {
  document.querySelectorAll('.panel').forEach(el => { el.scrollTop = 0; });
  $('#panelAssembly').classList.toggle('on', mode === 'a');
  $('#panelPart').classList.toggle('on', mode === 'p');
}
function fillPart(i) {
  const p = PIEZAS[i];
  $('#pFig').textContent = `fig. ${pad(i + 1)}`;
  $('#pName').textContent = p.nombre;
  $('#pSub').textContent = p.subtitulo;
  $('#pNum').textContent = pad(i + 1);
  $('#pOverview').textContent = p.overview;
  $('#pFuente').innerHTML = p.fuente ? `Source: <a href="${p.fuente}" target="_blank" rel="noopener">${p.fuente.replace(/^https?:\/\//, '')}</a>` : '';
  $('#pSpecs').innerHTML = p.specs.map(([k, v]) => `<div><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
  $('#pCount').textContent = `${pad(i + 1)} / ${pad(PIEZAS.length)}`;
  $('#figLabel').textContent = `fig. ${pad(i + 1)} ${p.nombre.toLowerCase()}`;
}
function isolate(i) {
  if (!parts.length) return;
  i = (i + PIEZAS.length) % PIEZAS.length;
  if (focusIdx >= 0 && focusIdx !== i) {
    // cambio directo de pieza: transición rápida
    $('#panelPart').classList.add('swap');
    setTimeout(() => { fillPart(i); $('#panelPart').classList.remove('swap'); }, 180);
  } else fillPart(i);
  focusIdx = i; focusTarget = 1; spin = 0;
  userZoom = 1; syncControls();
  document.getElementById('right').classList.remove('open');
  showPanel('p');
  $('#hint').textContent = 'drag to rotate · pinch to zoom';
  document.body.classList.add('iso');
}
function back() {
  document.getElementById('right').classList.remove('open');
  focusTarget = 0; returning = true; userZoom = 1; syncControls();
  showPanel('a');
  $('#figLabel').textContent = 'fig. 00 assembly';
  $('#hint').textContent = HINT0;
  document.body.classList.remove('iso');
}
$('#btnBack').addEventListener('click', back);
const sheet = () => document.getElementById('right');
$('#sheetHandle').addEventListener('click', () => { sheet().classList.toggle('open'); });
function syncControls() { // en la web embebida no secuestrar el scroll de la página hasta aislar una pieza
  const on = !EMBED || focusTarget === 1;
  controls.enabled = on; canvas.style.touchAction = on ? 'none' : 'pan-y';
}
$('#btnPrev').addEventListener('click', () => isolate(focusIdx - 1));
$('#btnNext').addEventListener('click', () => isolate(focusIdx + 1));
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') back();
  else if (e.key === 'ArrowRight') isolate(focusTarget ? focusIdx + 1 : 0);
  else if (e.key === 'ArrowLeft') isolate(focusTarget ? focusIdx - 1 : PIEZAS.length - 1);
  else if (e.key === 'e' || e.key === 'E') btn.click();
});

// ---------- Picking ----------
const ray = new THREE.Raycaster(); const mouse = new THREE.Vector2();
let downXY = null;
function pick(ev) {
  const r = canvas.getBoundingClientRect();
  mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const hits = ray.intersectObjects(parts.filter(p => p.vis > 0.5).map(p => p.fill), false);
  return hits.length ? hits[0].object.userData.idx : -1;
}
canvas.addEventListener('pointermove', ev => {
  if (focusTarget || ev.pointerType !== 'mouse') return;
  const i = pick(ev); hoverIdx = i; canvas.style.cursor = i >= 0 ? 'pointer' : 'default';
});
canvas.addEventListener('pointerdown', ev => downXY = [ev.clientX, ev.clientY]);
canvas.addEventListener('pointerup', ev => {
  if (!downXY || Math.hypot(ev.clientX - downXY[0], ev.clientY - downXY[1]) > 8) return;
  if (focusTarget) return;
  const i = pick(ev); if (i >= 0) isolate(i);
});

// ---------- Etiquetas ----------
const labelsEl = $('#labels'), svg = $('#leaders');
function buildLabels() {
  parts.forEach((p, i) => {
    const d = document.createElement('div'); d.className = 'lbl';
    d.innerHTML = `<b>${pad(i + 1)}</b><span class="ln"> ${p.nombre.toLowerCase()}</span>`;
    d.addEventListener('click', () => isolate(i));
    d.addEventListener('mouseenter', () => hoverIdx = i);
    d.addEventListener('mouseleave', () => hoverIdx = -1);
    labelsEl.appendChild(d); p.lbl = d;
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); svg.appendChild(l); p.leader = l;
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 2.2); svg.appendChild(c); p.dot = c;
  });
}

// ---------- Layout ----------
let W = 1, H = 1, baseZoom = 1;
function resize() {
  const r = stage.getBoundingClientRect(); W = r.width; H = r.height;
  renderer.setSize(W, H, false);
  const half = 1; const a = W / H;
  camera.left = -half * a; camera.right = half * a; camera.top = half; camera.bottom = -half;
  camera.updateProjectionMatrix();
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
}
window.addEventListener('resize', resize);

const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
const camHome = ISO.clone().multiplyScalar(500);

function partLocalPos(p, e) { // posición del grupo en coords STEP relativas al centro del cubo
  return new THREE.Vector3(p.at[0] - CENTRO.x, p.at[1] - CENTRO.y, p.at[2] - CENTRO.z + p.explode * e).add(new THREE.Vector3((p.explodeX || 0) * e, 0, 0));
}
const EXP_MAX = Math.max(...PIEZAS.map(p => p.explode)), EXP_MIN = Math.min(...PIEZAS.map(p => p.explode));
const zOf = (id, e) => { const p = PIEZAS.find(q => q.id === id); return p.at[2] - CENTRO.z + p.explode * e; };

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  IRI_UNIFORMS.uTime.value = now / 1000;
  explode = damp(explode, explodeTarget, 5, dt);
  if (Math.abs(explode - explodeTarget) < 0.0005) explode = explodeTarget;
  focusT = damp(focusT, focusTarget, 4.5, dt);
  if (Math.abs(focusT - focusTarget) < 0.001) focusT = focusTarget;
  const e = ease(explode), f = ease(focusT);
  slider.value = Math.round(explode * 100);
  slider.style.setProperty('--p', (explode * 100) + '%');
  counter.textContent = String(Math.round(explode * 100)).padStart(3, '0') + '%';
  btn.textContent = explodeTarget > 0.5 ? 'assemble' : 'explode';

  if (focusTarget === 0 && returning) {
    // volver a la vista isométrica
    camera.position.lerp(camHome, 1 - Math.exp(-6 * dt));
    camera.lookAt(0, 0, 0);
    controls.target.set(0, 0, 0);
  }

  // altura total para encuadre
  const span = 110 + (EXP_MAX - EXP_MIN) * e;
  root.position.y = -((EXP_MAX + EXP_MIN) / 2) * e * (1 - f);
  heroEl.style.opacity = Math.max(0, 1 - e * 3) * (1 - f);
  const asp = W / H; let zoomAsm = 1 / Math.max(88 + span * 0.47, (W < 600 ? 112 : 95) / asp);
  let zoomFocus = zoomAsm;

  parts.forEach((p, i) => {
    const isF = i === focusIdx;
    const lp = partLocalPos(p, e);
    // centro de la pieza
    const c = p.center;
    if (isF) {
      // desplazar para que su centro quede en el origen (rotación del pivote incluida)
      const cr = c.clone().applyEuler(p.pivot.rotation);
      const target = new THREE.Vector3(-cr.x, -cr.y, -cr.z);
      p.group.position.copy(lp.lerp(target, f));
      const size = p.bb.getSize(new THREE.Vector3()).length();
      zoomFocus = 1 / Math.max(size * 0.62, size * 0.5 / asp);
    } else p.group.position.copy(lp);
    const vis = focusIdx < 0 ? 1 : (isF ? 1 : 1 - f);
    p.vis = vis;
    p.group.visible = vis > 0.01;
    const hl = (hoverIdx < 0 || hoverIdx === i) ? 1 : 0.35;
    p.hover = damp(p.hover || 1, hl, 10, dt);
    const baseLine = modo === 'material' ? 0.22 : 1;
    const lineO = isF ? baseLine * (1 - f) + f * 0.1 : vis * baseLine;
    p.edges.material.opacity = lineO * (modo === 'material' ? (hoverIdx === i ? 3.5 : 1) : p.hover);
    if (p.colorMat.emissive) p.colorMat.emissive.setScalar(hoverIdx === i && modo === 'material' ? 0.06 : 0);
    p.fill.material.opacity = isF ? 1 - f : vis;
    p.fill.visible = p.fill.material.opacity > 0.01;
    p.iri.visible = isF && f > 0.01;
    p.iri.material.uniforms.opacity.value = isF ? f : 0;
    p.iri.material.depthWrite = f > 0.6;
    // giro de la pieza aislada
    if (isF) {
      spin += dt * 0.35 * f;
      p.group.rotation.set(0, 0, 0);
    } else p.group.rotation.set(0, 0, 0);
  });
  if (focusIdx >= 0) {
    root.rotation.z = spin * (focusTarget ? 1 : 0) * 1 + 0; // giro sobre el eje vertical
    if (!focusTarget) root.rotation.z = damp(root.rotation.z, 0, 6, dt);
  }
  if (focusT === 0 && focusTarget === 0) { root.rotation.z = 0; spin = 0; if (focusIdx >= 0) focusIdx = -1; }

  lastZoom = (zoomAsm + (zoomFocus - zoomAsm) * f) * userZoom;
  camera.zoom = lastZoom;
  camera.updateProjectionMatrix();

  // líneas guía
  const pos = guideGeo.attributes.position.array; let k = 0;
  const push = (a, b) => { pos.set(a, k); pos.set(b, k + 3); k += 6; };
  const P = i => parts[i] ? partLocalPos(parts[i], e) : new THREE.Vector3();
  if (parts.length === PIEZAS.length) {
    const zBaseBot = zOf('BASE_V07_IMANES', e), zBaseTop = zBaseBot + 15.1, zPat = zOf('PATAS', e);
    const zCuBot = zOf('CUERPO_V07_IMANES', e), zCuTop = zCuBot + 100;
    const zTapaBot = zOf('TAPA_V07_BORDES', e), zTapaTop = zTapaBot + 3;
    push([0, 0, zPat - 14], [0, 0, zTapaTop + 16]); // eje del despiece
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) push([sx * 32.5, sy * 32.5, zPat + 1.2], [sx * 32.5, sy * 32.5, zBaseBot]);
    { const pt = PIEZAS.find(q => q.id === 'TORNILLO'); const xs = (pt.explodeX || 0) * e; push([-7.3 + xs, 0, pt.at[2] - CENTRO.z], [-3.7, 0, pt.at[2] - CENTRO.z]); }
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      push([sx * 46.85, sy * 46.85, zBaseTop], [sx * 50, sy * 50, zCuBot]);
      push([sx * 50, sy * 50, zCuTop], [sx * 47.95, sy * 47.95, zTapaBot]);
    }
  }
  guideGeo.attributes.position.needsUpdate = true;
  guideGeo.setDrawRange(0, k / 3);
  guides.computeLineDistances();
  guideMat.opacity = Math.min(1, e * 1.5) * 0.9 * (1 - f);
  guides.visible = guideMat.opacity > 0.01;

  controls.update();
  if (camera.zoom !== lastZoom) { userZoom = Math.min(4, Math.max(0.5, userZoom * camera.zoom / lastZoom)); camera.zoom = lastZoom = lastZoom * 1; }
  renderer.render(scene, camera);

  // etiquetas
  const lo = Math.max(0, Math.min(1, (e - 0.35) / 0.5)) * (1 - f);
  root.updateMatrixWorld();
  const placed = [];
  parts.forEach((p, i) => {
    const show = lo > 0.01;
    p.lbl.style.opacity = lo; p.lbl.style.pointerEvents = lo > 0.5 ? 'auto' : 'none';
    p.leader.style.opacity = lo; p.dot.style.opacity = lo;
    if (!show) return;
    const wb = new THREE.Box3().setFromObject(p.fill);
    tmp.set(wb.max.x, (wb.min.y + wb.max.y) / 2, wb.min.z);
    tmp.project(camera);
    const ax = (tmp.x + 1) / 2 * W, ay = (1 - tmp.y) / 2 * H;
    if (!isFinite(ax) || !isFinite(ay)) return;
    let ly = ay;
    const gap = W < 600 ? 30 : 24; for (const y of placed) if (Math.abs(ly - y) < gap) ly = y - gap;
    placed.push(ly);
    const narrow = W < 600; const lx = narrow ? Math.min(W - 34, Math.max(ax + 26, W * 0.80)) : Math.min(W - 190, Math.max(ax + 70, W * 0.70));
    p.lbl.style.transform = `translate(${lx + 6}px, ${ly - 9}px)`;
    p.leader.setAttribute('points', `${ax},${ay} ${ax + 24},${ly} ${lx},${ly}`);
    p.dot.setAttribute('cx', ax); p.dot.setAttribute('cy', ay);
    p.lbl.classList.toggle('hl', hoverIdx === i);
  });
  requestAnimationFrame(frame);
}

(async () => {
  const q0 = new URLSearchParams(location.search);
  resize();
  await loadAll();
  buildList(); buildLabels(); setModo(q0.get('modo') === 'lineal' ? 'lineal' : 'material');
  document.getElementById('btnModo').addEventListener('click', () => setModo(modo === 'material' ? 'lineal' : 'material'));
  document.body.classList.add('ready'); syncControls(); $('#hint').textContent = HINT0;
  // parámetros de la URL para capturas: ?explode=1&pieza=3
  const q = new URLSearchParams(location.search);
  if (q.has('cam')) { const [x, y, z] = q.get('cam').split(',').map(Number); camHome.set(x, y, z).normalize().multiplyScalar(500); camera.position.copy(camHome); }
  if (q.has('explode')) explodeTarget = explode = parseFloat(q.get('explode'));
  if (q.has('pieza')) { isolate(parseInt(q.get('pieza')) - 1); if (q.has('inst')) focusT = 1; }
  requestAnimationFrame(frame);
  window.__ready = true;
})();
