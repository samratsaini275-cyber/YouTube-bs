// Narrative 31: "In This Town… (season 6: tiny and giant animals)" finale. A parade of tiny animals from the season, then the regular-size cat.
// Hook: the rule under 2 s; first frame shows a tiny dog, elephant and panda marching past Gary.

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

function dog(k, parent) {
  const { mat, box, cyl, ball, cone, group } = k;
  const brown = mat('#C98A4B', { rough: .8 }), dark = mat('#7A4A22');
  const d = { root: group([0, 0, 0], parent) };
  d.body = group([0, 0, 0], d.root);
  const b = ball(.8, brown, [0, 1.1, 0], d.body); b.scale.set(1.5, .8, .9);
  d.head = group([-1.2, 1.7, 0], d.body);
  ball(.6, brown, [0, 0, 0], d.head); box(.55, .35, .45, brown, [-.55, -.15, 0], d.head);
  ball(.12, mat('#222222'), [-.85, -.05, 0], d.head);
  d.mouth = box(.35, .06, .3, mat('#7A2A2A'), [-.6, -.36, 0], d.head);
  for (const z of [-.25, .25]) { ball(.12, mat('#FFFFFF'), [-.4, .2, z * 1.3], d.head); ball(.06, mat('#111111'), [-.48, .2, z * 1.45], d.head); }
  d.ears = [-1, 1].map(s => { const e = box(.18, .5, .3, dark, [.1, .1, s * .55], d.head); e.rotation.x = s * .3; return e; });
  d.legs = [];
  for (const x of [-.8, .8]) for (const z of [-.35, .35]) d.legs.push(cyl(.14, .14, .7, brown, [x, .35, z], d.body, 8));
  d.tail = cyl(.07, .07, .7, brown, [1.3, 1.5, 0], d.body, 6); d.tail.rotation.z = -.8;
  return d;
}
const trot = (d, t, sp = 18) => d.legs.forEach((l, i) => l.rotation.z = .5 * Math.sin(t * sp + i * Math.PI / 2));

function elephant(k, parent) {
  const { mat, box, cyl, ball, group } = k;
  const g = mat('#9AA0A8', { rough: .7 });
  const e = { root: group([0, 0, 0], parent) };
  const b = ball(1, g, [0, 1.5, 0], e.root); b.scale.set(1.35, 1, 1);
  e.head = group([1.2, 2, 0], e.root); ball(.75, g, [0, 0, 0], e.head);
  for (const z of [-.3, .3]) { ball(.12, mat('#FFFFFF'), [.55, .2, z], e.head); ball(.06, mat('#111111'), [.65, .2, z], e.head); }
  e.ears = [-1, 1].map(s => { const ear = ball(.7, mat('#B8A0A8', { rough: .7 }), [-.1, .1, s * .7], e.head); ear.scale.set(.8, 1, .15); return ear; });
  e.trunk = []; let prev = e.head;
  for (let i = 0; i < 5; i++) { const t = group(i ? [0, -.32, 0] : [.65, -.2, 0], prev); cyl(.17 - i * .02, .19 - i * .02, .36, g, [0, -.16, 0], t, 10); e.trunk.push(t); prev = t; }
  e.legs = []; for (const x of [-.7, .7]) for (const z of [-.45, .45]) e.legs.push(cyl(.28, .28, 1, g, [x, .5, z], e.root, 10));
  const tail = cyl(.04, .04, .6, g, [-1.4, 1.5, 0], e.root, 6); tail.rotation.z = .6;
  return e;
}
const trunk = (e, t, up = .4) => e.trunk.forEach((s, i) => s.rotation.z = up * (1 + .3 * Math.sin(t * 3 + i)));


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
  w.flags = group(); const fc = ['#E74C3C', '#F1C40F', '#3498DB', '#2ECC71', '#AF7AC5']; for (let i = 0; i < 10; i++) { const f = cone(.12, .22, mat(fc[i % 5]), [-4.5 + i, 2.3, -2.4], w.flags, 3); f.rotation.x = Math.PI; } box(10, .02, .02, mat('#FDFEFE'), [0, 2.42, -2.4], w.flags);
  w.d = dog(k, k.scene); w.e = elephant(k, k.scene); w.pd = panda(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
// Parade: each tiny animal walks along +x. The dog model faces -x, the elephant +x, the panda +z.
const dogAt = (w, x, z, ry, t, walk) => { const d = w.d; d.root.visible = true; d.root.position.set(x, 0, z); d.root.rotation.set(0, ry, 0); d.root.scale.setScalar(.3); d.head.rotation.set(0, 0, 0); if (walk) trot(d, t, 20); else d.legs.forEach(l => l.rotation.z = 0); d.tail.rotation.z = -.8 + .4 * Math.sin(t * 12); };
const eleAt = (w, x, z, ry, t, walk) => { const e = w.e; e.root.visible = true; e.root.position.set(x, 0, z); e.root.rotation.set(0, ry, 0); e.root.scale.setScalar(.24); e.legs.forEach((l, i) => l.rotation.z = walk ? .3 * Math.sin(t * 10 + i * Math.PI / 2) : 0); trunk(e, t, -.4); };
const panAt = (w, x, z, ry, t, walk) => { const b = w.pd; b.root.visible = true; b.root.position.set(x, walk ? Math.abs(Math.sin(t * 8)) * .04 : 0, z); b.root.rotation.set(0, ry, walk ? .1 * Math.sin(t * 8) : 0); b.root.scale.setScalar(.2); b.arms.forEach(a => a.rotation.set(0, 0, 0)); };
const parade = (w, x0, t, walk = true) => { dogAt(w, x0, .8, Math.PI, t, walk); eleAt(w, x0 - .85, .8, 0, t, walk); panAt(w, x0 - 1.55, .8, Math.PI / 2, t, walk); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '584',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'EVERYTHING IS TINY',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'EVERYTHING IS TINY'],
  title: 'In this town, everything is tiny (season finale: Gary the ant and the cat)',
  description: 'Season finale: a tiny dog, a tiny elephant and a tiny panda march past Gary in a parade. Then the cat walks in, regular size. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'tiny', 'animals', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: a town of tiny animals is made up. Quiz fact: the hog-nosed, or bumblebee, bat of Thailand is one of the smallest mammals, with a wingspan of about 15 cm (6 inches) (Encyclopaedia Britannica, "Bat" and "Hog-nosed bat").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, everything is tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'flags', 'g'], ...env,
      cam: { pos: [0, 2.3, 6.2], look: [.1, 1.42, .5], fov: 46, to: { pos: [0, 2.3, 5.8], look: [.1, 1.42, .5], fov: 44 } },
      update: (w, p, t) => { w.cr.visible = false; parade(w, .75 + p * .3, t); gy(w, -1.4, 0, .1, .3, t); },
    },
    {
      say: 'A tiny dog, a tiny elephant, a tiny panda.',
      show: ['floor', 'path', 'trees', 'fence', 'flags'], ...env,
      cam: { pos: [0, 1.8, 5], look: [0, .8, .6], fov: 44, to: { pos: [0, 1.8, 4.7], look: [0, .8, .6], fov: 42 } },
      update: (w, p, t) => { w.g.visible = false; w.cr.visible = false; parade(w, -.2 + p * 1.8, t); },
    },
    {
      say: 'They marched past Gary in a parade.',
      show: ['floor', 'path', 'trees', 'fence', 'flags', 'g'], ...env,
      cam: { pos: [-.4, 2.4, 5.4], look: [0, 1, .4], fov: 46, to: { pos: [-.4, 2.4, 5], look: [0, 1, .4], fov: 44 } },
      update: (w, p, t) => { w.cr.visible = false; parade(w, -.4 + p * 2.6, t); gy(w, -.3, 0, -.2, 0, t); w.g.rotation.y = -.3 + .3 * Math.sin(t * 3); },
    },
    {
      say: 'Then the cat walked in. Regular size.',
      show: ['floor', 'path', 'trees', 'fence', 'flags', 'g'], ...env,
      cam: { pos: [0, 2.6, 6.6], look: [.3, 1.1, 0], fov: 50, to: { pos: [0, 2.6, 6.2], look: [.3, 1.1, 0], fov: 48 } },
      update: (w, p, t) => { parade(w, .4, t, false); gy(w, -1.6, 0, .2, 0, t); const f = Math.min(1, p * 1.4); ctAt(w, 3.2 - f * 1.4, Math.abs(Math.sin(t * 6)) * .05 * (f < 1 ? 1 : 0), -.6, Math.PI, .5); w.d.head.rotation.z = -.3; },
    },
    {
      say: 'Everyone hid behind Gary. Again.',
      show: ['floor', 'path', 'trees', 'fence', 'flags', 'g'], ...env,
      cam: { pos: [-.2, 2.6, 6.6], look: [.1, 1.1, 0], fov: 50, to: { pos: [-.2, 2.6, 6.2], look: [.1, 1.1, 0], fov: 48 } },
      update: (w, p, t) => { const f = Math.min(1, p * 2); const sh = .02 * Math.sin(t * 35); dogAt(w, -1.5 + 1.2 * (1 - f) + sh, -.1, 0, t, f < 1); eleAt(w, -2.1 + 1 * (1 - f) + sh, -.3, Math.PI, t, f < 1); panAt(w, -.8 + .8 * (1 - f) + sh, -.2, Math.PI / 2, t, f < 1); gy(w, -1.3, 0, .6, 0, t); ctAt(w, 1.8, 0, -.6, Math.PI + .2, .5); w.c.head.rotation.z = -.3; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.2 : .9); },
    },
    {
      say: 'Best tiny animal this season: the dog, the panda, or the dinosaur? Comment below.',
      quiz: { q: 'Best tiny animal this season?', options: ['The dog', 'The panda', 'The dinosaur'], answer: 'Fun fact: the bumblebee bat is one of the smallest mammals, with a wingspan of about 15 centimetres.' },
      show: ['floor', 'path', 'trees', 'fence', 'flags', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 6.2], look: [.1, 1.42, .5], fov: 46, to: { pos: [-1.2, 2.3, 6.2], look: [.1, 1.42, .5] } },
      update: (w, p, t) => { w.cr.visible = false; parade(w, .85, t, false); gy(w, -1.4, 0, .1, .3, t); },
    },
  ],
};
