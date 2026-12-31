// Edificio 3D del hero. Todo se construye con primitivas: no hay modelos externos.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const FLOORS = [0, 1, 2, 3]; // plantas, de abajo a arriba: sobre mí, habilidades, servicios, proyectos
const C = { pink: '#e9b3bf', wall: '#8fae94', wall2: '#7a9c81', floor: '#cfdbd1', ink: '#17332b', berry: '#a82a4c', wood: '#c08a5e',
  leaf: '#4f8463', glow: '#f5dc9a', white: '#fbfaf4', ground: '#c5d3c7', road: '#aebfb2', far: '#d2ded4', glass: '#5d7f74', steel: '#9fb0a6' };
const W = 9, D = 2.9, H = 2.8, T = 0.5, STEP = 1.35;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a, b, t) => a + (b - a) * t;

// Acumula piezas de color y las une en una sola malla
class Kit {
  parts = [];
  add(g, color) {
    g = g.index ? g.toNonIndexed() : g;
    g.deleteAttribute('uv');
    const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    this.parts.push(g);
    return this;
  }
  box(x, y, z, w, h, d, c) { return this.add(new THREE.BoxGeometry(w, h, d).translate(x + w / 2, y + h / 2, z + d / 2), c); }
  cyl(x, y, z, r, h, c, axis = 'y', r2 = r) {
    const g = new THREE.CylinderGeometry(r2, r, h, 20);
    if (axis === 'x') g.rotateZ(Math.PI / 2);
    if (axis === 'z') g.rotateX(Math.PI / 2);
    return this.add(g.translate(x, y, z), c);
  }
  ball(x, y, z, r, c) { return this.add(new THREE.IcosahedronGeometry(r, 2).translate(x, y, z), c); }
  mesh(mat) {
    const m = new THREE.Mesh(mergeGeometries(this.parts), mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

const table = (k, x, z, w, d, h, y = T) => k.box(x, y + h, z, w, 0.1, d, C.wood).box(x + 0.05, y, z + 0.05, 0.1, h, d - 0.1, C.ink).box(x + w - 0.15, y, z + 0.05, 0.1, h, d - 0.1, C.ink);
const screen = (k, x, y, z, w, h, c) => k.box(x, y, z, w, h, 0.1, C.ink).box(x + 0.07, y + 0.07, z + 0.1, w - 0.14, h - 0.14, 0.02, c);
const plant = (k, x, z, s = 1, y = T) => k.box(x, y, z, 0.36 * s, 0.36 * s, 0.36 * s, C.berry).ball(x + 0.18 * s, y + 0.7 * s, z + 0.18 * s, 0.38 * s, C.leaf);
const chair = (k, x, z, c) => k.box(x, T, z, 0.55, 0.42, 0.5, c).box(x, T + 0.42, z + 0.4, 0.55, 0.5, 0.1, c);

const rooms = [
  // Sobre mí: música, fútbol y entrenamiento
  k => {
    k.box(0.35, T, 0.25, 2.5, 0.75, 0.75, C.wood);
    for (let i = 0; i < 15; i++) k.box(0.47 + i * 0.15, T + 0.1, 0.98, 0.1, 0.52, 0.05, [C.berry, C.white, C.leaf, C.glow, C.ink][i % 5]);
    k.box(0.95, T + 0.75, 0.32, 1.2, 0.14, 0.62, C.ink).cyl(1.42, T + 0.91, 0.63, 0.27, 0.04, '#0c1f19').cyl(1.42, T + 0.935, 0.63, 0.1, 0.03, C.berry).box(1.85, T + 0.89, 0.4, 0.06, 0.05, 0.42, C.glow);
    for (const x of [0.4, 2.35]) k.box(x, T + 0.75, 0.35, 0.42, 0.75, 0.42, C.ink).cyl(x + 0.21, T + 0.97, 0.78, 0.14, 0.04, C.pink, 'z').cyl(x + 0.21, T + 1.28, 0.78, 0.08, 0.04, C.pink, 'z');
    // arco y balón
    k.box(3.5, T, 0.2, 2.1, 0.02, 2.3, C.leaf);
    for (const x of [3.65, 5.35]) k.box(x, T, 0.75, 0.08, 1.15, 0.08, C.white).box(x, T, 0.25, 0.06, 0.06, 0.5, C.white);
    k.box(3.65, T + 1.1, 0.75, 1.78, 0.08, 0.08, C.white);
    for (let i = 1; i < 8; i++) k.box(3.65 + i * 0.22, T, 0.3, 0.02, 1.1, 0.02, C.white);
    for (let i = 1; i < 5; i++) k.box(3.65, T + i * 0.22, 0.3, 1.75, 0.02, 0.02, C.white);
    k.ball(4.75, T + 0.24, 1.85, 0.23, C.white);
    for (const [a, b, c] of [[0, 0.21, 0.1], [0.17, 0, 0.16], [-0.12, 0.02, 0.2], [0.02, -0.12, 0.2]]) k.ball(4.75 + a, T + 0.24 + b, 1.85 + c, 0.065, C.ink);
    // pesas
    k.box(6.1, T, 0.3, 2.6, 0.05, 2.1, C.ink).box(6.9, T + 0.35, 0.75, 0.5, 0.14, 1.5, C.berry).box(7.05, T, 0.85, 0.2, 0.35, 0.12, C.steel).box(7.05, T, 1.95, 0.2, 0.35, 0.12, C.steel);
    for (const x of [6.62, 7.6]) k.box(x, T, 0.6, 0.09, 1.1, 0.09, C.steel);
    k.cyl(7.15, T + 1.13, 0.64, 0.035, 2.2, C.steel, 'x');
    for (const x of [6.2, 6.33, 7.97, 8.1]) k.cyl(x, T + 1.13, 0.64, 0.33, 0.1, C.leaf, 'x');
    for (const z of [1.55, 1.95]) k.cyl(8.2, T + 0.17, z, 0.05, 0.5, C.steel, 'x').cyl(7.98, T + 0.17, z, 0.14, 0.14, C.berry, 'x').cyl(8.42, T + 0.17, z, 0.14, 0.14, C.berry, 'x');
  },
  // Habilidades: servidores y mesa de trabajo
  k => {
    for (let i = 0; i < 3; i++) {
      const x = 0.4 + i;
      k.box(x, T, 0.25, 0.85, 1.7, 0.7, C.ink);
      for (let j = 0; j < 5; j++) k.box(x + 0.08, T + 0.16 + j * 0.3, 0.95, 0.69, 0.19, 0.03, '#3f6a5b').box(x + 0.14, T + 0.22 + j * 0.3, 0.98, 0.1, 0.07, 0.02, (i + j) % 3 ? C.glow : C.pink);
    }
    table(k, 3.9, 0.6, 3.3, 1.05, 0.78);
    screen(k, 4.15, T + 0.98, 0.8, 1.15, 0.7, C.wall); screen(k, 5.45, T + 0.98, 0.8, 1.15, 0.7, C.glow);
    k.box(4.65, T + 0.88, 0.8, 0.15, 0.1, 0.15, C.ink).box(5.95, T + 0.88, 0.8, 0.15, 0.1, 0.15, C.ink).box(4.7, T + 0.88, 1.25, 0.9, 0.05, 0.28, C.white).cyl(6.85, T + 1, 1.3, 0.1, 0.24, C.berry);
    chair(k, 4.9, 1.85, C.berry);
    k.box(7.7, T, 0.4, 0.95, 0.75, 0.85, C.wood).box(7.8, T + 0.75, 0.5, 0.7, 0.5, 0.62, C.pink);
    plant(k, 8.2, 2.1, 1.1);
  },
  // Servicios: sala de reunión
  k => {
    screen(k, 0.6, T + 0.4, 0.4, 2.4, 1.35, C.white);
    k.box(0.85, T + 1.3, 0.52, 1.9, 0.16, 0.02, C.ink).box(0.85, T + 0.65, 0.52, 0.85, 0.5, 0.02, C.berry).box(1.85, T + 0.92, 0.52, 0.9, 0.12, 0.02, C.wall).box(1.85, T + 0.68, 0.52, 0.6, 0.12, 0.02, C.wall);
    table(k, 3.7, 0.9, 2.6, 1, 0.72);
    k.box(4, T + 0.82, 1.2, 0.6, 0.04, 0.42, C.white).box(5.2, T + 0.82, 1.2, 0.62, 0.04, 0.45, C.ink).box(5.2, T + 0.84, 1.2, 0.62, 0.42, 0.04, C.ink);
    chair(k, 4.05, 2.05, C.leaf); chair(k, 5.3, 2.05, C.berry);
    for (let i = 0; i < 2; i++) k.box(7 + i * 0.75, T, 0.3, 0.7, 1.3 - i * 0.3, 0.6, i ? C.berry : C.leaf).box(7.2 + i * 0.75, T + 0.6, 0.9, 0.3, 0.07, 0.04, C.white);
    plant(k, 0.4, 2.1, 1); plant(k, 7.9, 1.8, 1.25);
  },
  // Proyectos: la barbería de Jerdd y el mostrador de JerddPos
  k => {
    // tocador con espejo
    k.box(0.35, T, 0.15, 1.7, 0.7, 0.45, C.wood).box(0.3, T + 0.7, 0.12, 1.8, 0.08, 0.52, C.white)
      .box(0.55, T + 0.85, 0.16, 1.3, 1.15, 0.08, C.berry).box(0.65, T + 0.95, 0.24, 1.1, 0.95, 0.03, '#c9e0dc');
    for (const [x, c] of [[0.45, C.leaf], [1.85, C.glow], [1.98, C.berry]]) k.cyl(x, T + 0.9, 0.5, 0.05, 0.24, c);
    // silla de barbero
    k.cyl(1.45, T + 0.05, 1.7, 0.4, 0.1, C.steel).cyl(1.45, T + 0.28, 1.7, 0.09, 0.4, C.steel)
      .box(1.08, T + 0.46, 1.35, 0.74, 0.18, 0.74, C.berry).box(1.08, T + 0.6, 1.27, 0.74, 0.8, 0.15, C.berry).box(1.24, T + 1.42, 1.28, 0.42, 0.24, 0.13, C.berry)
      .box(0.96, T + 0.64, 1.4, 0.12, 0.22, 0.62, C.ink).box(1.82, T + 0.64, 1.4, 0.12, 0.22, 0.62, C.ink)
      .box(1.16, T + 0.2, 2.09, 0.58, 0.28, 0.07, C.ink).box(1.12, T + 0.14, 2.09, 0.66, 0.07, 0.3, C.steel);
    // poste de rayas
    k.cyl(0.42, T + 0.08, 2.35, 0.24, 0.16, C.ink).cyl(0.42, T + 1.62, 2.35, 0.22, 0.12, C.ink).ball(0.42, T + 1.78, 2.35, 0.17, C.white);
    for (let i = 0; i < 12; i++) k.cyl(0.42, T + 0.22 + i * 0.115, 2.35, 0.16, 0.116, [C.berry, C.white, C.ink, C.white][i % 4]);
    for (let r = 0; r < 3; r++) {
      k.box(2.3, T + 0.15 + r * 0.55, 0.15, 1.35, 0.07, 0.5, C.wood);
      for (let i = 0; i < 3; i++) k.box(2.4 + i * 0.41, T + 0.22 + r * 0.55, 0.25, 0.28, 0.2 + ((i * 7 + r * 3) % 4) * 0.06, 0.28, [C.berry, C.glow, C.leaf, C.white, C.pink][(i + r * 2) % 5]);
    }
    k.box(3.9, T, 1, 3.6, 0.85, 0.8, C.white).box(3.8, T + 0.85, 0.92, 3.8, 0.1, 0.96, C.wood).box(4.1, T + 0.2, 1.8, 3.2, 0.42, 0.03, C.berry);
    screen(k, 5.1, T + 1.08, 1.2, 1.25, 0.85, C.glow);
    k.box(5.6, T + 0.95, 1.2, 0.25, 0.14, 0.2, C.ink);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) k.box(5.25 + i * 0.27, T + 1.24 + j * 0.28, 1.32, 0.2, 0.2, 0.02, (i + j) % 2 ? C.leaf : C.berry);
    k.box(6.08, T + 1.24, 1.32, 0.16, 0.48, 0.02, C.ink);
    k.box(6.65, T + 0.95, 1.2, 0.5, 0.28, 0.42, C.ink).box(6.75, T + 1.2, 1.35, 0.3, 0.42, 0.03, C.white).box(4.15, T + 0.95, 1.2, 0.6, 0.35, 0.45, C.pink);
    k.box(7.9, T, 0.4, 0.8, 0.6, 0.75, C.wood).box(7.98, T + 0.6, 0.48, 0.6, 0.5, 0.55, C.wood);
    plant(k, 8.25, 2.1, 1.1);
  }
];

function textTexture(text, font, color, bg, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = color; g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center';
  g.fillText(text, w / 2, h / 2 + h * 0.04, w * 0.92);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// floors: nombres de las plantas de abajo a arriba · contact: texto del buzón
// Es asíncrona y hace pausas para no bloquear la página mientras se construye.
const pause = () => new Promise(r => setTimeout(r));
export async function createScene(canvas, { name, floors: names, contact }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 260);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });

  const rig = new THREE.Group(); scene.add(rig);
  const base = new THREE.Group(); base.position.set(-W / 2, 0, -D / 2); rig.add(base);

  /* Fachadas */
  const glass = FLOORS.map(() => new THREE.MeshBasicMaterial({ color: C.glass }));
  const facade = (w, i, wins, door) => {
    const k = new Kit(), g = new THREE.Group(), h = H - T;
    k.box(0, 0, 0, w, h, 0.12, C.pink);
    const panes = [];
    for (const x of wins) {
      k.box(x - 0.1, 0.38, 0.1, 1.6, 1.62, 0.07, C.ink).box(x - 0.2, 0.28, 0.1, 1.8, 0.12, 0.22, C.berry);
      for (const o of [0, 0.74]) panes.push(new THREE.PlaneGeometry(0.66, 1.42).translate(x + o + 0.33, 1.19, 0.18));
    }
    if (door !== undefined) {
      k.box(door - 0.1, 0, 0.1, 1.3, 2, 0.07, C.ink).box(door, 0, 0.12, 1.1, 1.9, 0.09, C.berry).ball(door + 0.92, 0.95, 0.24, 0.07, C.glow);
      panes.push(new THREE.PlaneGeometry(0.7, 0.7).translate(door + 0.55, 1.4, 0.22));
    }
    g.add(k.mesh(mat));
    if (panes.length) g.add(new THREE.Mesh(mergeGeometries(panes), glass[i]));
    return g;
  };

  const slabMats = [];
  const floors = [];
  for (const i of FLOORS) {
    const g = new THREE.Group(); g.userData.i = i;
    const slabMat = new THREE.MeshLambertMaterial({ color: C.pink }); slabMats.push(slabMat);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.3, T, D + 0.3).translate(W / 2, T / 2, D / 2), slabMat);
    slab.castShadow = slab.receiveShadow = true;
    const label = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.42),
      new THREE.MeshBasicMaterial({ map: textTexture(names[i], '700 62px "Atkinson Hyperlegible Next Variable",sans-serif', '#fff', C.berry, 520, 84) }));
    label.position.set(1.5, T / 2, D + 0.165);
    const shell = new Kit().box(0, T, 0, W, H - T, 0.06, C.wall).box(0, T, 0, 0.06, H - T, D, C.wall2).box(0.06, T, 0.06, W - 0.06, 0.012, D - 0.06, C.floor).mesh(mat);
    const back = facade(W, i, [0.7, 2.75, 4.8, 6.85]); back.rotation.y = Math.PI; back.position.set(W, T, 0);
    const left = facade(D, i, [0.75]); left.rotation.y = -Math.PI / 2; left.position.set(0, T, 0);
    const props = new Kit(); rooms[i](props);
    const room = props.mesh(mat);
    const L = new THREE.Group(); L.position.set(0, T, D); L.add(facade(W / 2, i, [0.5, 2.55]));
    const R = new THREE.Group(); R.position.set(W, T, D);
    const rf = i ? facade(W / 2, i, [0.5, 2.55]) : facade(W / 2, i, [2.55], 0.6); rf.position.x = -W / 2; R.add(rf);
    const S = new THREE.Group(); S.position.set(W, T, 0);
    const sf = facade(D, i, [0.75]); sf.rotation.y = Math.PI / 2; sf.position.z = D; S.add(sf);
    const lamp = new THREE.PointLight(C.glow, 0, 9, 1.4); lamp.position.set(W / 2, H - 0.5, D * 0.75);
    g.add(slab, label, shell, back, left, room, L, R, S, lamp);
    g.position.y = i * H;
    base.add(g);
    floors.push({ g, L, R, S, room, lamp });
    await pause();
  }

  /* Azotea y rótulo */
  const roof = new THREE.Group(); roof.position.y = 4 * H; base.add(roof);
  const rk = new Kit().box(-0.15, 0, -0.15, W + 0.3, 0.35, D + 0.3, C.pink)
    .box(7.1, 0.35, 0.5, 1.3, 0.8, 1, C.wall).box(7.3, 1.15, 0.7, 0.9, 0.12, 0.6, C.ink)
    .cyl(1, 0.95, 0.9, 0.5, 1.2, C.steel).cyl(1, 1.65, 0.9, 0.55, 0.22, C.leaf, 'y', 0.15)
    .box(1, 0.35, D - 0.35, 0.14, 0.7, 0.14, C.ink).box(W - 1.14, 0.35, D - 0.35, 0.14, 0.7, 0.14, C.ink)
    .box(0.3, 0.95, D - 0.4, W - 0.6, 1.5, 0.24, C.berry);
  roof.add(rk.mesh(mat));
  const signMat = new THREE.MeshBasicMaterial({ map: textTexture(name, '150px Bungee,sans-serif', '#fff', C.berry, 1400, 230) });
  for (const back of [0, 1]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.9, 1.3), signMat);
    s.position.set(W / 2, 1.7, back ? D - 0.41 : D - 0.15); if (back) s.rotation.y = Math.PI;
    roof.add(s);
  }

  /* Calle: palmeras, farola y buzón */
  await pause();
  const env = new THREE.Group(); base.add(env);
  const ek = new Kit().box(-3.4, -0.4, -8.2, W + 7.4, 0.4, D + 13, C.ground).box(-3.4, 0, D + 2.2, W + 7.4, 0.015, 1.8, C.road);
  for (let i = 0; i < 6; i++) ek.box(-2.8 + i * 2.8, 0.01, D + 3.02, 1.4, 0.015, 0.14, C.white);
  const palm = (x, z, h) => {
    const n = 7;
    for (let i = 0; i < n; i++) ek.cyl(x + Math.sin(i / n * 1.4) * 0.45, (i + 0.5) * h / n, z, 0.17 - i * 0.008, h / n + 0.02, i % 2 ? '#a97a55' : C.wood, 'y', 0.13);
    const tx = x + Math.sin(1.3) * 0.45;
    const at = t => [2.1 * t, 0.95 * t - 1.75 * t * t];
    for (let a = 0; a < 8; a++) for (let j = 0; j < 6; j++) {
      const [x0, y0] = at(j / 6), [x1, y1] = at((j + 1) / 6);
      const g = new THREE.BoxGeometry(Math.hypot(x1 - x0, y1 - y0) + 0.05, 0.06, 0.2 + Math.sin((j + 0.6) / 6 * Math.PI) * 0.34);
      g.rotateZ(Math.atan2(y1 - y0, x1 - x0)).translate((x0 + x1) / 2, (y0 + y1) / 2, 0).rotateY(a * Math.PI / 4 + 0.2).translate(tx, h, z);
      ek.add(g, a % 2 ? C.leaf : '#5f9a74');
    }
    for (const [a, b] of [[0.18, 0.1], [-0.15, 0.14], [0, -0.18]]) ek.ball(tx + a, h - 0.14, z + b, 0.15, '#8a5a3a');
  };
  palm(-2, -1.6, 4.6); palm(W + 2.4, -2.4, 4); palm(W + 1.6, -6.2, 5.2);
  ek.cyl(-1.6, 1.5, D + 1.5, 0.06, 3, C.ink).ball(-1.6, 3.1, D + 1.5, 0.27, C.glow);
  const box = new THREE.Group(); box.userData.i = 4; env.add(box);
  const mk = new Kit().cyl(7.1, 0.4, D + 1.4, 0.08, 0.8, C.ink).box(6.7, 0.8, D + 1.1, 0.8, 0.8, 0.6, C.berry).box(6.85, 1.3, D + 1.7, 0.5, 0.08, 0.03, C.ink);
  env.add(ek.mesh(mat)); box.add(mk.mesh(mat));
  const post = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.5), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide,
    map: textTexture(contact, '700 74px "Atkinson Hyperlegible Next Variable",sans-serif', C.ink, C.white, 380, 100) }));
  post.position.set(8.7, 0.75, D + 1.5); box.add(post);
  const far = [[-3, -7.8, 3, 7.5], [2.4, -7.8, 3.4, 10.5], [8, -7.8, 3, 6]].map(([x, z, w, h]) => {
    const m = new Kit().box(0, 0, 0, w, h, 2.4, C.far).mesh(mat); m.castShadow = false; m.position.set(x, 0, z); env.add(m); return m;
  });

  /* Luz */
  const amb = new THREE.HemisphereLight('#ffffff', '#c9d8cc', 1.9); scene.add(amb);
  const sun = new THREE.DirectionalLight('#fff4de', 1.9);
  sun.position.set(14, 26, 20); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(innerWidth < 861 ? 1024 : 2048); sun.shadow.normalBias = 0.05; sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 80 });
  scene.add(sun);

  let vw = 1, vh = 1, night = 0, hover = -1, openNow = 0;
  const cGlass = new THREE.Color(C.glass), cGlow = new THREE.Color(C.glow), v = new THREE.Vector3(), ray = new THREE.Raycaster();

  // p: avance del scroll (0-1) · dock: rectángulo en pantalla de las filas del menú, o null si el menú es una barra
  // free: { top, bottom, tags } espacio libre bajo el texto (y borde superior de las etiquetas) cuando la portada va apilada, o null si va en dos columnas
  function update(p, dock, free) {
    const small = !!free, room = free ? Math.max(free.bottom - free.top, 120) : 0;
    const spin = ease(seg(p, 0.03, 0.42)), out = ease(seg(p, 0.76, 0.94));
    const open = ease(seg(p, 0.4, 0.58)) * (1 - ease(seg(p, 0.74, 0.88)));
    openNow = open;
    floors.forEach((f, i) => {
      const o = small ? open : clamp(open * 1.36 - (3 - i) * 0.12), swing = Math.min(1, o / 0.75), keep = 1 - seg(o, 0.55, 1);
      f.g.position.z = -i * STEP * open;
      f.L.rotation.y = -swing * 1.9; f.R.rotation.y = swing * 1.9; f.S.rotation.y = swing * 1.5;
      f.L.scale.x = f.R.scale.x = f.S.scale.z = Math.max(keep, 0.001);
      f.L.visible = f.R.visible = f.S.visible = keep > 0.01;
      const pop = seg(o, 0.25, 0.9); f.room.scale.y = Math.max(0.001, 1 + Math.sin(pop * Math.PI) * 0.12) * Math.max(0.001, ease(pop));
      f.room.position.y = T * (1 - f.room.scale.y); f.room.visible = pop > 0;
      let lit = Math.max(night * 0.85, seg(p, 0.1 + i * 0.07, 0.15 + i * 0.07)); lit = lerp(lit, i === 3 ? 1 : 0, out);
      glass[i].color.lerpColors(cGlass, cGlow, lit);
      f.lamp.intensity = night * 10 + (1 - night) * 2 * open;
      slabMats[i].emissive.set(i === hover ? '#7a4a18' : '#000');
    });
    roof.position.z = -4 * STEP * open;
    const env1 = 1 - ease(seg(p, 0.74, 0.87)); env.visible = env1 > 0.01; env.scale.setScalar(Math.max(env1, 0.001));
    env.position.set(W / 2 * (1 - env1), 0, D / 2 * (1 - env1));
    const rise = Math.max(1 - ease(seg(p, 0.02, 0.1)), ease(seg(p, 0.42, 0.56)));
    far.forEach(m => { m.visible = rise > 0.01; m.scale.y = Math.max(rise, 0.001); });

    // Encuadre
    const fit = small ? Math.min(vw * 0.9 / 14.5, room * 0.94 / 16.5) : Math.min(vh * 0.84 / 17.5, vw * 0.44 / 14.5);
    const mid = small ? Math.min(vw * 0.94 / 14.5, (free.tags - 64) * 0.94 / 17) : Math.min(vh * 0.86 / 18, vw * 0.6 / 15);
    let s = lerp(fit, mid, spin), ox = small ? 0 : lerp(vw * 0.215, 0, spin), oy = small ? lerp(free.top + room / 2 - vh / 2, (free.tags + 64) / 2 - vh / 2, spin) : vh * 0.02;
    let ty = 6.1, sq = 1;
    if (dock) {
      const ds = dock.width / (W + 0.3), dq = dock.height / (4 * H * ds);
      sq = lerp(1, dq, out); s = lerp(s, ds, out);
      ox = lerp(ox, dock.left + dock.width / 2 - vw / 2, out); oy = lerp(oy, dock.top + dock.height / 2 - vh / 2, out);
      ty = lerp(ty, 2 * H * dq, out);
    } else if (out > 0) { oy -= vh * out; }
    rig.scale.y = sq;
    const az = THREE.MathUtils.degToRad(lerp(45 + 360 * spin, 360, dock ? out : 0));
    const el = THREE.MathUtils.degToRad(lerp(35.26 - Math.sin(spin * Math.PI) * 17, 0, dock ? out : 0));
    const tz = -2 * STEP * open * 0.7;
    camera.position.set(Math.sin(az) * Math.cos(el) * 90, ty + Math.sin(el) * 90, tz + Math.cos(az) * Math.cos(el) * 90);
    camera.lookAt(0, ty, tz);
    camera.zoom = s; camera.translateX(-ox / s); camera.translateY(oy / s);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld(); rig.updateMatrixWorld(true);
  }

  await pause();
  await renderer.compileAsync(scene, camera);

  return {
    update, renderer,
    render() { renderer.render(scene, camera); },
    resize(w, h) {
      vw = w; vh = h;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, w < 861 ? 1.5 : 1.75)); renderer.setSize(w, h, false);
      Object.assign(camera, { left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2 });
    },
    setNight(t) {
      night = t; amb.intensity = lerp(1.9, 0.75, t); sun.intensity = lerp(1.9, 0.45, t);
      sun.color.set(t > 0.5 ? '#a9c4ff' : '#fff4de');
    },
    setHover(i) { const c = hover !== i; hover = i; return c; },
    // punto en pantalla del extremo derecho de cada planta
    anchor(i) {
      v.set(W + 0.15, i * H + T / 2, -i * STEP * openNow).applyMatrix4(base.matrixWorld).project(camera);
      return [(v.x + 1) / 2 * vw, (1 - v.y) / 2 * vh];
    },
    pick(x, y) {
      ray.setFromCamera(new THREE.Vector2(x / vw * 2 - 1, 1 - y / vh * 2), camera);
      const hit = ray.intersectObjects([...floors.map(f => f.g), box], true)[0];
      let o = hit?.object; while (o && o.userData.i === undefined) o = o.parent;
      return o ? o.userData.i : -1;
    },
    info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles })
  };
}
