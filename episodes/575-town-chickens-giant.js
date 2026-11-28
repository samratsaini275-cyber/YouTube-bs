// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a giant white hen towering over tiny Gary.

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

function chicken(k, parent) {
  const { mat, ball, cone, cyl, box, group } = k;
  const white = mat('#F7F4EC', { rough: .7 }), red = mat('#E2453C'), yel = mat('#F2B21F');
  const c = { root: group([0, 0, 0], parent) };
  c.body = group([0, 0, 0], c.root);
  const b = ball(1.1, white, [0, 1.8, 0], c.body); b.scale.set(1.3, 1, 1);
  const tail = ball(.6, white, [-1.3, 2.4, 0], c.body); tail.scale.set(.6, 1.2, .8);
  c.head = group([1.1, 3.1, 0], c.body); ball(.5, white, [0, 0, 0], c.head); const bk = cone(.14, .35, yel, [.55, -.05, 0], c.head, 8); bk.rotation.z = -Math.PI / 2;
  for (let i = 0; i < 3; i++) ball(.14, red, [-.1 + i * .15, .5, 0], c.head); const wat = ball(.12, red, [.4, -.3, 0], c.head); wat.scale.y = 1.6;
  for (const z of [-1, 1]) { ball(.1, mat('#FFFFFF'), [.3, .15, z * .33], c.head); ball(.05, mat('#111111'), [.36, .16, z * .38], c.head); }
  c.wings = [-1, 1].map(z => { const w = group([0, 2, z * .9], c.body); const m = ball(.55, white, [-.2, -.2, 0], w); m.scale.set(1.3, .8, .3); w.userData.z = z; return w; });
  c.legs = [-1, 1].map(z => { const l = group([.1, .8, z * .4], c.root); cyl(.07, .07, .8, yel, [0, 0, 0], l, 6); for (let t = -1; t <= 1; t++) { const toe = cyl(.05, .05, .4, yel, [.18, -.4, t * .12], l, 5); toe.rotation.z = Math.PI / 2; } l.userData.z = z; return l; });
  return c;
}
const flap = (c, t, a = 1) => c.wings.forEach(w => w.rotation.x = -w.userData.z * a * (.2 + 1 * Math.abs(Math.sin(t * 12))));
const peck = (c, t) => { const a = Math.max(0, Math.sin(t * 8)); c.body.rotation.z = -a * .5; };

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.car = group(); box(1.8, .5, .9, mat('#E74C3C'), [0, .45, 0], w.car); box(1, .4, .8, mat('#E74C3C'), [-.1, .9, 0], w.car); box(.95, .3, .82, mat('#AED6F1', { glow: .2 }), [-.1, .92, 0], w.car); for (const x of [-.6, .6]) for (const z of [-.45, .45]) { const wh = cyl(.2, .2, .1, mat('#222222'), [x, .2, z], w.car, 12); wh.rotation.x = Math.PI / 2; }
  w.egg = group(); const eg = ball(1, mat('#FBF3E4', { rough: .5 }), [0, 1.3, 0], w.egg); eg.scale.set(.85, 1.25, .85); w.crack = box(1.2, .06, .05, mat('#5D4037'), [0, 1.5, .84], w.egg); w.crack.rotation.z = .3;
  w.chick = group(); const cb = ball(1, mat('#F7DC6F', { rough: .8 }), [0, 1, 0], w.chick); cb.scale.set(1, .95, .95); const bk = cone(.16, .4, mat('#F39C12'), [.95, 1.25, 0], w.chick, 8); bk.rotation.z = -Math.PI / 2; for (const z of [-.35, .35]) { ball(.13, mat('#FFFFFF'), [.78, 1.45, z], w.chick); ball(.07, mat('#111111'), [.88, 1.46, z], w.chick); } const sh = k.mesh(new k.THREE.SphereGeometry(.85, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), mat('#FBF3E4'), [0, 1.75, 0], w.chick); sh.scale.set(1, .8, 1);
  w.ck = chicken(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const hen = (w, x, z, ry, s, t) => { const c = w.ck; c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.set(0, ry, 0); c.root.scale.setScalar(s); c.body.rotation.set(0, 0, 0); c.head.rotation.set(0, 0, .1 * Math.sin(t * 3)); c.wings.forEach(g => g.rotation.x = 0); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '575',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'GIANT CHICKENS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'CHICKENS ARE GIANT'],
  title: 'In this town, chickens are giant (Gary the ant and the cat)',
  description: 'A giant chicken laid an egg as big as a car. Gary guarded it. Then it hatched, and the chick was bigger than the cat. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'chicken', 'egg', 'giant', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: giant chickens are made up. Quiz fact: the ostrich egg is the largest egg in the world, averaging about 150 mm (6 inches) long and about 1.35 kg (3 pounds) (Encyclopaedia Britannica, "Ostrich").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, chickens are giant.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 6.6, 11], look: [0, 5.2, 0], fov: 50, to: { pos: [0, 6.6, 10.5], look: [0, 5.2, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'car', 'egg', 'chick'); w.cr.visible = false; hen(w, .4, -1.2, -Math.PI / 2 + .4, 1.4, t); w.ck.head.rotation.z = -.3; gy(w, -1, 0, .4, .4, t); },
    },
    {
      say: 'One laid an egg as big as a car.',
      show: ['floor', 'path', 'trees', 'fence', 'car', 'egg'], ...env,
      cam: { pos: [0, 4, 10], look: [0, 2.2, 0], fov: 50, to: { pos: [0, 4, 9.5], look: [0, 2.2, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'chick'); w.cr.visible = false; w.g.visible = false; hen(w, -1.6, -1.4, -.3, 1, t); const f = Math.min(1, p * 1.6); w.egg.position.set(.4, 0, .2); w.egg.scale.setScalar(.4 + f * .6); w.car.position.set(1.8, 0, 1.4); w.car.rotation.y = -.4; },
    },
    {
      say: 'Gary guarded it all night.',
      show: ['floor', 'path', 'trees', 'fence', 'egg', 'g'], sky: '#2C3E70', lightAt: [3, 8, 8], lightDist: 24,
      cam: { pos: [-.4, 2.6, 6.4], look: [.2, 1.4, .4], fov: 48, to: { pos: [-.4, 2.6, 6], look: [.2, 1.4, .4], fov: 46 } },
      update: (w, p, t) => { hide(w, 'chick', 'car'); w.cr.visible = false; w.ck.root.visible = false; w.egg.position.set(.4, 0, .2); w.egg.scale.setScalar(1); w.crack.visible = false; gy(w, -.8, 0, 1.4, .2 * Math.sin(t * 1.5), t); },
    },
    {
      say: 'Then it hatched.',
      show: ['floor', 'path', 'trees', 'fence', 'egg', 'g'], ...env,
      cam: { pos: [-.4, 2.8, 6.8], look: [.3, 1.5, .3], fov: 48, to: { pos: [-.4, 2.8, 6.4], look: [.3, 1.5, .3], fov: 46 } },
      update: (w, p, t) => { hide(w, 'chick', 'car'); w.cr.visible = false; w.ck.root.visible = false; w.egg.position.set(.4, 0, .2); w.egg.scale.setScalar(1); w.egg.rotation.z = .12 * Math.sin(t * 18); w.crack.visible = p > .3; gy(w, -.9, 0, 1.4, 0, t); w.g.position.y = Math.abs(Math.sin(t * 8)) * .06; },
    },
    {
      say: 'The chick was bigger than the cat.',
      show: ['floor', 'path', 'trees', 'fence', 'chick', 'g'], ...env,
      cam: { pos: [-.2, 2.8, 7.4], look: [.2, 1.3, .3], fov: 50, to: { pos: [-.2, 2.8, 7], look: [.2, 1.3, .3], fov: 48 } },
      update: (w, p, t) => { hide(w, 'egg', 'car'); w.ck.root.visible = false; w.egg.rotation.z = 0; w.chick.position.set(.4, 0, .2); w.chick.rotation.y = -.5; w.chick.position.y = Math.abs(Math.sin(t * 5)) * .1; ctAt(w, 1.5, 0, 1.4, Math.PI + .5, .3); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.2 : 1.5); w.c.head.rotation.z = -.4; gy(w, -1.1, 0, 1.5, 0, t); },
    },
    {
      say: 'Best breakfast: eggs, pancakes, or cereal? Comment below.',
      quiz: { q: 'What is the best breakfast?', options: ['Eggs', 'Pancakes', 'Cereal'], answer: 'Fun fact: ostriches lay the biggest real eggs, about 1.35 kilograms each.' },
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [2, 6.6, 11], look: [0, 5.2, 0], fov: 50, to: { pos: [-2, 6.6, 11], look: [0, 5.2, 0] } },
      update: (w, p, t) => { hide(w, 'car', 'egg', 'chick'); w.cr.visible = false; hen(w, .4, -1.2, -Math.PI / 2 + .4, 1.4, t); gy(w, -1, 0, .4, .4, t); },
    },
  ],
};
