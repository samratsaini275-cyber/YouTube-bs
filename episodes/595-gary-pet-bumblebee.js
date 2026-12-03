// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a round fuzzy bumblebee hovering beside him.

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

// A round fuzzy bumblebee facing +x: yellow and black stripes, big eyes, little see-through wings.
function bumble(k, parent) {
  const { mat, ball, cyl, box, group } = k;
  const ye = mat('#F4D03F', { rough: 1 }), bk = mat('#1C1C1C', { rough: 1 });
  const b = { root: group([0, 0, 0], parent) };
  b.body = group([0, 0, 0], b.root);
  const bd = ball(.45, ye, [0, 0, 0], b.body); bd.scale.set(1.25, 1, 1);
  for (const x of [-.18, .18]) { const st = cyl(.455, .455, .12, bk, [x - .05, 0, 0], b.body, 20); st.rotation.z = Math.PI / 2; st.scale.set(1, 1, 1); }
  b.head = group([.5, .05, 0], b.body); ball(.25, bk, [0, 0, 0], b.head); for (const z of [-.12, .12]) { ball(.09, mat('#FFFFFF'), [.17, .06, z], b.head); ball(.045, mat('#111111'), [.23, .06, z], b.head); seg(k, [.05, .18, z], [.2, .45, z * 2.5], bk, b.head, .015); }
  b.wings = [-1, 1].map(z => { const g = group([-.05, .35, z * .15], b.body); const wg = ball(.3, mat('#EBF5FB', { opacity: .55 }), [0, .05, z * .3], g); wg.scale.set(1.2, .15, .9); wg.castShadow = false; g.userData.z = z; return g; });
  return b;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.flowers = group(); const fc = ['#E74C3C', '#F1C40F', '#AF7AC5', '#EC7063', '#5DADE2']; for (let i = 0; i < 5; i++) { const f = group([-2 + i, 0, -.6 + (i % 2) * .4], w.flowers); cyl(.03, .03, 1, mat('#27AE60'), [0, .5, 0], f, 6); for (let j = 0; j < 5; j++) { const a = j / 5 * Math.PI * 2; const pt = ball(.13, mat(fc[i]), [Math.cos(a) * .15, 1.05, Math.sin(a) * .15], f); pt.scale.y = .4; } ball(.08, mat('#F39C12'), [0, 1.07, 0], f); }
  w.pollen = group(); for (let i = 0; i < 14; i++) { const d = ball(.035, mat('#F7DC6F', { glow: .5 }), [0, 0, 0], w.pollen); d.userData.i = i; d.castShadow = false; }
  w.hearts = group(); for (let i = 0; i < 3; i++) { const h = ball(.07, mat('#EC407A', { glow: .6 }), [0, 0, 0], w.hearts); h.userData.i = i; h.castShadow = false; }
  w.bb = bumble(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const BB = .7;
const bee = (w, x, y, z, ry, t, s = BB) => { const b = w.bb; b.root.visible = true; b.root.position.set(x, y + .06 * Math.sin(t * 6), z); b.root.rotation.set(0, ry, 0); b.root.scale.setScalar(s); b.wings.forEach(g => g.rotation.x = g.userData.z * .5 * Math.sin(t * 45)); };
const puff = (w, x, y, z, t, r = .8) => { w.pollen.visible = true; w.pollen.children.forEach(d => { const a = d.userData.i / 14 * Math.PI * 2, f = (t * .8 + d.userData.i / 14) % 1; d.position.set(x + Math.cos(a) * r * f, y + Math.sin(a * 2) * .3 * f + .2, z + Math.sin(a) * r * .5 * f); }); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '595',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET BUMBLEBEE',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET BUMBLEBEE.'],
  title: 'Gary the ant got a pet bumblebee',
  description: 'Its hugs are so fuzzy. It visits every flower in the garden. Then it covers Gary in pollen, and the cat sneezes. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'bumblebee', 'bee', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: the bumblebee genus, Bombus, has over 250 species of large bees (Encyclopaedia Britannica, "Bumblebee").',
  ],
  setup,
  scenes: [
    {
      say: 'Meet Gary\'s pet bumblebee.',
      show: ['floor', 'path', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'flowers', 'pollen', 'hearts'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); bee(w, .7, .8, .6, Math.PI + .6, t); },
    },
    {
      say: 'Hugs? So fuzzy.',
      show: ['floor', 'path', 'g', 'hearts'], ...env,
      cam: { pos: [0, 1.6, 3.6], look: [0, .7, .4], fov: 42, to: { pos: [0, 1.6, 3.3], look: [0, .7, .4], fov: 40 } },
      update: (w, p, t) => { hide(w, 'flowers', 'pollen'); w.cr.visible = false; gy(w, -.45, 0, .4, 0, t); bee(w, .35, .55, .45, Math.PI, t, .65); w.hearts.children.forEach(h => { const f = (t * .7 + h.userData.i / 3) % 1; h.position.set(-.05 + (h.userData.i - 1) * .2, 1.1 + f * .8, .5); h.scale.setScalar(1 + f); }); },
    },
    {
      say: 'It visits every flower in the garden.',
      show: ['floor', 'path', 'g', 'flowers'], ...env,
      cam: { pos: [0, 2.2, 5.8], look: [0, 1.1, -.2], fov: 48, to: { pos: [0, 2.2, 5.4], look: [0, 1.1, -.2], fov: 46 } },
      update: (w, p, t) => { hide(w, 'pollen', 'hearts'); w.cr.visible = false; const q = p * 4.5, i = Math.min(4, Math.floor(q)), f = q - i; const f0 = w.flowers.children[i], f1 = w.flowers.children[Math.min(4, i + 1)]; const x = f0.position.x + (f1.position.x - f0.position.x) * Math.max(0, f - .5) * 2, z = f0.position.z + (f1.position.z - f0.position.z) * Math.max(0, f - .5) * 2; bee(w, x, 1.35 + (f > .5 ? .3 * Math.sin((f - .5) * 2 * Math.PI) : 0), z + .1, 0, t, .5); gy(w, -1.4, 0, 1.2, .3, t); },
    },
    {
      say: 'Then it covered Gary in pollen.',
      show: ['floor', 'path', 'g', 'pollen'], ...env,
      cam: { pos: [0, 1.7, 4], look: [0, .7, .4], fov: 44, to: { pos: [0, 1.7, 3.6], look: [0, .7, .4], fov: 42 } },
      update: (w, p, t) => { hide(w, 'flowers', 'hearts'); w.cr.visible = false; gy(w, -.3, 0, .4, 0, t); w.g.rotation.z = .08 * Math.sin(t * 8); bee(w, .3 + .3 * Math.cos(t * 4), 1.2, .5 + .2 * Math.sin(t * 4), -t * 4, t, .5); puff(w, -.1, .4, .5, t); },
    },
    {
      say: 'Then it landed on the cat. The cat sneezed.',
      show: ['floor', 'path', 'g', 'pollen'], ...env,
      cam: { pos: [.2, 2.4, 6], look: [.2, 1.3, 0], fov: 48, to: { pos: [.2, 2.4, 5.6], look: [.2, 1.3, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'flowers', 'hearts'); ctAt(w, .2, 0, -.4, Math.PI + .3, .45); w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const n = w.c.head.localToWorld(new T.Vector3(1.3, 0, 0)); const f = Math.min(1, p * 1.8); const sn = p > .6; bee(w, n.x + (1 - f) * 1.2, n.y + .2 + (1 - f) * .8, n.z, Math.PI, t, .35); w.c.head.rotation.z = sn ? -.35 : .1; w.c.eyes.forEach((e, i) => e.scale.y = sn ? (i % 2 ? .2 : .15) : (i % 2 ? 1.6 : 1)); w.pollen.visible = sn; if (sn) puff(w, n.x, n.y - .3, n.z, t, 1.2); gy(w, -1.6, 0, .9, .3, t); },
    },
    {
      say: 'Best name for a pet bumblebee: Fuzzball, Buzzy, or Honey? Comment below.',
      quiz: { q: 'Best name for a pet bumblebee?', options: ['Fuzzball', 'Buzzy', 'Honey'], answer: 'Fun fact: there are more than 250 kinds of bumblebees.' },
      show: ['floor', 'path', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'flowers', 'pollen', 'hearts'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); bee(w, .7, .8, .6, Math.PI + .6, t); },
    },
  ],
};
