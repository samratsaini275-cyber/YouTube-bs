// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows an ant-sized T. rex with its mouth open next to Gary.

function seg(k, a, b, m, parent, r = .12) {
  const A = new k.THREE.Vector3(...a), B = new k.THREE.Vector3(...b), len = A.distanceTo(B);
  const c = k.cyl(r, r, len, m, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], parent, 8);
  c.quaternion.setFromUnitVectors(new k.THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  c.castShadow = false;
  return c;
}
function gary(k, parent, s = 2, hat = '#FFC21F') {
  const { mat, ball, group } = k, g = group([0, 0, 0], parent), black = mat('#141414', { rough: .4 });
  g.scale.setScalar(s);
  ball(.28, black, [-.38, .32, 0], g); ball(.2, black, [0, .3, 0], g); ball(.22, black, [.36, .34, 0], g);
  for (const z of [-1, 1]) ball(.07, mat('#FFFFFF', { glow: .4 }), [.5, .42, z * .11], g);
  g.userData.legs = [];
  for (const x of [-.18, 0, .18]) for (const z of [-1, 1]) g.userData.legs.push(seg(k, [x, .3, 0], [x + .05, 0, z * .38], black, g, .03));
  seg(k, [.45, .44, .06], [.75, .78, .2], black, g, .025); seg(k, [.45, .44, -.06], [.75, .78, -.2], black, g, .025);
  if (hat) { const h = k.mesh(new k.THREE.SphereGeometry(.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(hat), [.36, .5, 0], g); h.castShadow = false; }
  return g;
}
function scurry(g, t, sp = 30) { g.userData.legs.forEach((l, i) => { l.rotation.x = .35 * Math.sin(t * sp + i * 1.7); }); }

function cat(k, parent) {
  const { mat, ball, cyl, cone, group } = k;
  const org = mat('#F2A04A', { rough: .85 }), wht = mat('#FFF4E6'), pnk = mat('#F49AAE');
  const c = { root: group([0, 0, 0], parent) };
  c.body = ball(1.5, org, [-1.6, 1.4, 0], c.root); c.body.scale.set(1.4, 1, 1);
  c.head = group([.6, 2.4, 0], c.root); ball(1.3, org, [0, 0, 0], c.head); const mz = ball(.6, wht, [.95, -.35, 0], c.head); mz.scale.set(.6, .7, 1.1);
  ball(.15, pnk, [1.3, -.12, 0], c.head);
  c.eyes = []; for (const z of [-1, 1]) { const e = ball(.28, mat('#7BC96F', { glow: .2 }), [1, .35, z * .5], c.head); e.scale.x = .5; const pu = ball(.14, mat('#111111'), [1.13, .35, z * .5], c.head); pu.scale.set(.4, 1.6, .6); c.eyes.push(e, pu); const ear = cone(.45, .8, org, [-.1, 1.15, z * .7], c.head, 4); ear.rotation.x = z * .3; cone(.25, .5, pnk, [.05, 1.1, z * .7], c.head, 4); }
  for (let i = 0; i < 6; i++) { const z = i < 3 ? -1 : 1; const wk = cyl(.015, .015, 1.6, mat('#FFFFFF'), [1.3, -.3 + (i % 3) * .12, z * .9], c.head, 4); wk.rotation.set(Math.PI / 2, 0, (i % 3 - 1) * .2); }
  c.paw = group([.8, .5, .9], c.root); const pw = ball(.5, org, [0, 0, 0], c.paw); pw.scale.set(1.2, .6, 1); ball(.3, wht, [.3, -.1, 0], c.paw);
  for (const z of [-.9]) { const l = ball(.5, org, [.8, .4, z], c.root); l.scale.set(1.2, .6, 1); }
  c.tail = group([-3.4, 1.8, 0], c.root); const tl = cyl(.2, .15, 2.4, org, [0, 1.2, 0], c.tail, 8);
  return c;
}

function rex(k, parent) {
  const { mat, box, cyl, ball, cone, group } = k;
  const g = mat('#5FA05A', { rough: .7 }), belly = mat('#C9E3A0', { rough: .7 });
  const r = { root: group([0, 0, 0], parent) };
  r.body = group([0, 0, 0], r.root);
  const torso = ball(3, g, [0, 7, 0], r.body); torso.scale.set(1.5, 1, .9);
  ball(2.2, belly, [1.4, 6.6, 0], r.body).scale.set(1, .9, .7);
  r.tail = [];
  let prev = r.body;
  for (let i = 0; i < 6; i++) { const t = group(i ? [-1.4, 0, 0] : [-4, 7, 0], prev); cyl(1.4 - i * .2, 1.6 - i * .2, 1.6, g, [-.7, 0, 0], t, 12).rotation.z = Math.PI / 2; r.tail.push(t); prev = t; }
  r.neck = group([3.6, 9, 0], r.body);
  r.head = group([1.2, 1.2, 0], r.neck);
  box(3.6, 2, 2.2, g, [.6, 0, 0], r.head);
  r.jaw = group([-.8, -1, 0], r.head); box(3.4, .7, 2, g, [1.6, -.2, 0], r.jaw);
  for (let i = 0; i < 6; i++) { cone(.15, .4, mat('#FFFFFF'), [-.6 + i * .5, -.85, .9], r.head, 6).rotation.x = Math.PI; cone(.15, .4, mat('#FFFFFF'), [-.6 + i * .5, -.85, -.9], r.head, 6).rotation.x = Math.PI; }
  for (const z of [-.8, .8]) { ball(.35, mat('#FFFFFF'), [0, .6, z * 1.2], r.head); ball(.18, mat('#111111'), [.15, .6, z * 1.35], r.head); }
  r.arms = [-1, 1].map(s => { const a = group([2.6, 7, s * 1.6], r.body); cyl(.25, .2, 1.2, g, [.4, -.4, 0], a, 8).rotation.z = 1; return a; });
  r.legs = [-1, 1].map(s => { const l = group([-.6, 5.2, s * 1.6], r.root); cyl(1, .7, 4, g, [0, -2.2, 0], l, 10); box(1.8, .5, 1.2, g, [.5, -4.3, 0], l); return l; });
  r.collar = k.torus(1.2, .2, mat('#E2453C'), [4.6, 9.4, 0], r.body); r.collar.rotation.x = 0; r.collar.rotation.y = Math.PI / 2;
  return r;
}
function stomp(r, t, sp = 4, still = false) {
  r.legs.forEach((l, i) => { l.rotation.z = still ? 0 : .35 * Math.sin(t * sp + i * Math.PI); });
  r.body.position.y = still ? 0 : .3 * Math.abs(Math.sin(t * sp));
  r.tail.forEach((s, i) => { s.rotation.y = .12 * Math.sin(t * 3 - i * .5); s.rotation.z = i === 0 ? .15 : .05; });
  r.jaw.rotation.z = -.15 - .1 * Math.sin(t * 2);
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.r = rex(k, k.scene); w.r.collar.visible = false;
  w.peep = group(); for (let i = 0; i < 3; i++) { const n = ball(.04, mat('#FDFEFE', { glow: .8 }), [0, 0, 0], w.peep); n.userData.i = i; n.castShadow = false; }
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const RS = .085;
const dn = (w, x, z, ry, t, walk = false, sp = 10) => { const r = w.r; r.root.visible = true; r.root.scale.setScalar(RS); r.root.position.set(x, .65 * RS, z); r.root.rotation.set(0, ry, 0); stomp(r, t, sp, !walk); r.neck.rotation.z = 0; };
// Little notes float out of the mouth: the "roar" is a tiny peep.
const peep = (w, t) => { const T = w.k.THREE; w.r.root.updateWorldMatrix(true, true); const m = w.r.head.localToWorld(new T.Vector3(2.4, -.6, 0)); w.peep.visible = true; w.peep.children.forEach(n => { const f = (t * .9 + n.userData.i / 3) % 1; n.position.set(m.x + f * .3, m.y + f * .35, m.z + f * .2); n.scale.setScalar(1 + f * 1.5); }); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '574',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY DINOSAURS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'DINOSAURS ARE TINY'],
  title: 'In this town, dinosaurs are tiny (Gary the ant and the cat)',
  description: 'A tiny T. rex tried to roar at Gary. Out came a peep. Then the cat showed up. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'dinosaur', 'trex', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: ant-sized dinosaurs are made up. Quiz fact: the name dinosaur comes from the Greek words deinos ("terrible" or "fearfully great") and sauros ("reptile" or "lizard"); Richard Owen proposed the name Dinosauria in 1842 (Encyclopaedia Britannica, "Dinosaur" and "How did Richard Owen choose the name Dinosauria?").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, dinosaurs are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 3.6, 5.8], look: [0, 1.2, .5], fov: 44, to: { pos: [0, 3.6, 5.4], look: [0, 1.2, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'peep'); w.cr.visible = false; dn(w, .75, .7, Math.PI + .5, t); w.r.jaw.rotation.z = -.6 - .1 * Math.sin(t * 8); gy(w, -.6, 0, .5, -.2, t); },
    },
    {
      say: 'One tried to roar at Gary.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.2, 2.4, 4.4], look: [0, .7, .5], fov: 44, to: { pos: [.2, 2.4, 4], look: [0, .7, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'peep'); w.cr.visible = false; dn(w, .7, .6, Math.PI, t); w.r.jaw.rotation.z = -.15 - Math.min(1, p * 2) * .6; w.r.neck.rotation.z = Math.min(1, p * 2) * .3; gy(w, -.8, 0, .6, 0, t); },
    },
    {
      say: 'Out came a tiny peep.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.2, 2, 3.6], look: [.2, .7, .5], fov: 42, to: { pos: [.2, 2, 3.3], look: [.2, .7, .5], fov: 40 } },
      update: (w, p, t) => { w.cr.visible = false; dn(w, .7, .6, Math.PI, t); w.r.jaw.rotation.z = -.75; w.r.neck.rotation.z = .3; peep(w, t); gy(w, -.8, 0, .6, 0, t); w.g.rotation.z = .08 * Math.sin(t * 12); },
    },
    {
      say: 'Then the cat showed up.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.4, 2.4, 6.4], look: [.6, 1, 0], fov: 50, to: { pos: [.4, 2.4, 6], look: [.6, 1, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'peep'); ctAt(w, 1.9, 0, -.6, Math.PI, .42); w.c.head.rotation.z = -.25; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2 : 1.3); dn(w, -.1, .7, 0, t); w.r.jaw.rotation.z = -.6; gy(w, -1, 0, .6, 0, t); },
    },
    {
      say: 'The tiny dinosaur chased it out of town.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.4, 2.4, 6.6], look: [.8, 1, 0], fov: 50, to: { pos: [.8, 2.4, 7], look: [1.4, 1, 0], fov: 50 } },
      update: (w, p, t) => { hide(w, 'peep'); const f = Math.max(0, (p - .15) * 1.3); ctAt(w, 1.9 + f * 3.2, Math.abs(Math.sin(t * 9)) * .2 * (f > 0 ? 1 : 0), -.6, f > 0 ? 0 : Math.PI, .42); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.4 : 1.6); dn(w, -.1 + f * 2.4, .6, 0, t, f > 0, 14); w.r.jaw.rotation.z = -.7; gy(w, -1, 0, .6, 0, t); w.g.rotation.z = f > 0 ? .25 * Math.sin(t * 8) : 0; },
    },
    {
      say: 'Best name for a tiny T. rex: Chomp, Pebble, or Rexy? Comment below.',
      quiz: { q: 'Best name for a tiny T. rex?', options: ['Chomp', 'Pebble', 'Rexy'], answer: 'Fun fact: "dinosaur" comes from Greek words meaning "fearfully great lizard."' },
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 3.6, 5.8], look: [0, 1.2, .5], fov: 44, to: { pos: [-1.2, 3.6, 5.8], look: [0, 1.2, .5] } },
      update: (w, p, t) => { hide(w, 'peep'); w.cr.visible = false; dn(w, .75, .7, Math.PI + .5, t); gy(w, -.6, 0, .5, -.2, t); },
    },
  ],
};
