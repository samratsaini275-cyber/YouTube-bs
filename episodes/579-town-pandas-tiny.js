// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows an ant-sized panda munching a leaf next to Gary.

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

function panda(k, parent) {
  const { mat, ball, group } = k;
  const white = mat('#F7F7F2', { rough: .8 }), black = mat('#1E1E22', { rough: .8 });
  const b = { root: group([0, 0, 0], parent) };
  b.body = group([0, 0, 0], b.root);
  const bd = ball(1.2, white, [0, 1.3, 0], b.body); bd.scale.set(1, 1.1, 1);
  const band = ball(1.22, black, [0, 1.85, 0], b.body); band.scale.set(1.01, .35, 1.01);
  b.head = group([0, 2.9, 0], b.body); ball(.85, white, [0, 0, 0], b.head);
  for (const x of [-1, 1]) { const e = ball(.28, black, [x * .6, .62, -.05], b.head); e.scale.z = .6; const pt = ball(.2, black, [x * .28, .12, .7], b.head); pt.scale.set(1, 1.3, .5); pt.rotation.z = x * .5; ball(.08, mat('#FFFFFF'), [x * .28, .16, .79], b.head); ball(.04, mat('#111111'), [x * .28, .16, .85], b.head); }
  b.nose = ball(.12, black, [0, -.15, .82], b.head); b.mouth = ball(.1, mat('#5A2A2A'), [0, -.38, .76], b.head); b.mouth.scale.set(1.2, .4, .6);
  b.arms = [-1, 1].map(x => { const a = group([x * .95, 1.9, .2], b.body); const m = ball(.38, black, [0, -.5, 0], a); m.scale.set(.9, 1.6, .9); a.userData.x = x; return a; });
  b.legs = [-1, 1].map(x => { const l = ball(.45, black, [x * .6, .35, .35], b.root); l.scale.set(1, .8, 1.3); return l; });
  return b;
}
const munch = (b, t) => b.mouth.scale.set(1.2, .4 + .5 * Math.abs(Math.sin(t * 12)), .6);

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.leaf = group(); const st = cyl(.015, .015, .4, mat('#58D68D'), [0, .2, 0], w.leaf, 6); const lf = ball(.09, mat('#2ECC71'), [0, .42, 0], w.leaf); lf.scale.set(.5, 1.6, .2);
  w.hut = group(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const p = cyl(.04, .04, .7, mat('#7DCEA0'), [Math.cos(a) * .35, .35, Math.sin(a) * .35], w.hut, 6); } const rf = cone(.5, .4, mat('#27AE60'), [0, .9, 0], w.hut, 10);
  w.pd = panda(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const PS = .2;
const pnd = (w, x, y, z, ry, t, s = PS) => { const b = w.pd; b.root.visible = true; b.root.position.set(x, y, z); b.root.rotation.set(0, ry, 0); b.root.scale.setScalar(s); b.head.rotation.set(0, 0, .05 * Math.sin(t * 2)); b.arms.forEach(a => a.rotation.set(0, 0, 0)); b.mouth.scale.set(1.2, .4, .6); };
// The panda holds the leaf in its right paw near its mouth.
const holdLeaf = (w, t) => { const b = w.pd; b.arms[1].rotation.set(-1.2, 0, .3); munch(b, t); b.root.updateWorldMatrix(true, true); const p = b.arms[1].localToWorld(new w.k.THREE.Vector3(0, -.9, .2)); w.leaf.visible = true; w.leaf.position.copy(p); w.leaf.position.y -= .2; w.leaf.rotation.set(.3, 0, -.3); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '579',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY PANDAS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'PANDAS ARE TINY'],
  title: 'In this town, pandas are tiny (Gary the ant and the cat)',
  description: 'A tiny panda snacked on one leaf all day. Gary built it a bamboo hut. Then the cat lay down on the hut. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'panda', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: ant-sized pandas are made up. Quiz fact: the giant panda has an enlarged wrist bone (the radial sesamoid) that works as an opposable false thumb for grasping bamboo stalks (Encyclopaedia Britannica, "Giant panda facts").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, pandas are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.32, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.32, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'hut'); w.cr.visible = false; pnd(w, .6, 0, .8, -.4, t); holdLeaf(w, t); gy(w, -.7, 0, .5, -.2, t); },
    },
    {
      say: 'One snacked on one leaf all day.',
      show: ['floor', 'path', 'trees', 'fence'], sky: '#F5B041', lightAt: [3, 8, 8], lightDist: 30,
      cam: { pos: [0, 1.2, 2.8], look: [0, .55, .4], fov: 42, to: { pos: [0, 1.2, 2.5], look: [0, .55, .4], fov: 40 } },
      update: (w, p, t) => { hide(w, 'hut'); w.g.visible = false; w.cr.visible = false; pnd(w, 0, 0, .4, 0, t); holdLeaf(w, t); w.leaf.scale.setScalar(1 - p * .4); },
    },
    {
      say: 'Gary built it a bamboo hut.',
      show: ['floor', 'path', 'trees', 'fence', 'g', 'hut'], ...env,
      cam: { pos: [.4, 2, 4.6], look: [0, .8, .4], fov: 44, to: { pos: [.4, 2, 4.2], look: [0, .8, .4], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.cr.visible = false; w.hut.position.set(.4, 0, .2); w.hut.scale.setScalar(Math.min(1, .2 + p * 1.2)); pnd(w, .75, 0, 1, -.5, t); w.pd.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * (2.2 + .3 * Math.sin(t * 8)))); gy(w, -.8, 0, .7, 0, t, p < .8); },
    },
    {
      say: 'Then the cat lay down on it.',
      show: ['floor', 'path', 'trees', 'fence', 'g', 'hut'], ...env,
      cam: { pos: [0, 2.4, 6], look: [.2, 1, 0], fov: 50, to: { pos: [0, 2.4, 5.6], look: [.2, 1, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.hut.position.set(.4, 0, .2); const f = Math.min(1, p * 1.5); w.hut.scale.set(1, 1 - f * .7, 1); ctAt(w, .9, .3 * (1 - f) + .3, 0, Math.PI + .3, .38); w.c.body.scale.set(1.4, .8, 1); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .3 : .2); pnd(w, 1.6, 0, 1, -.5, t); w.pd.mouth.scale.set(1.2, 1.2, .6); gy(w, -1.2, 0, 1, 0, t); },
    },
    {
      say: 'So the panda moved into the cat\'s fur.',
      show: ['floor', 'path', 'trees', 'fence', 'g', 'hut'], ...env,
      cam: { pos: [.4, 1.9, 4.2], look: [.5, .9, 0], fov: 44, to: { pos: [.4, 1.9, 3.9], look: [.5, .9, 0], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.hut.position.set(.4, 0, .2); w.hut.scale.set(1, .3, 1); ctAt(w, .9, .3, 0, Math.PI + .3, .38); w.c.body.scale.set(1.4, .8 + .03 * Math.sin(t * 2), 1); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .3 : .2); const f = Math.min(1, p * 1.4); pnd(w, 1.6 - f * .9, Math.sin(f * Math.PI) * .5 + f * .75, 1 - f * .7, -.3, t, .17); w.pd.mouth.scale.set(1.4, 1, .6); gy(w, -1.1, 0, .9, 0, t); },
    },
    {
      say: 'Best tiny panda snack: bamboo, an apple slice, or a cookie crumb? Comment below.',
      quiz: { q: 'Best snack for a tiny panda?', options: ['Bamboo', 'An apple slice', 'A cookie crumb'], answer: 'Fun fact: pandas have a wrist bone that works like an extra thumb for holding bamboo.' },
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.32, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.32, .5] } },
      update: (w, p, t) => { hide(w, 'hut'); w.cr.visible = false; pnd(w, .6, 0, .8, -.4, t); holdLeaf(w, t); gy(w, -.7, 0, .5, -.2, t); },
    },
  ],
};
