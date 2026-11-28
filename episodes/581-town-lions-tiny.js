// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows an ant-sized lion roaring next to Gary.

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

function lion(k, parent) {
  const { mat, ball, cyl, cone, group, box } = k;
  const fur = mat('#E8A94A', { rough: .8 }), mane = mat('#A0522D', { rough: .9 });
  const l = { root: group([0, 0, 0], parent) };
  const b = ball(.8, fur, [0, 1.1, 0], l.root); b.scale.set(1.5, .8, .8);
  for (const [x, z] of [[-.8, -.3], [-.8, .3], [.8, -.3], [.8, .3]]) cyl(.15, .13, .9, fur, [x, .45, z], l.root, 8);
  l.tail = cyl(.05, .05, 1.2, fur, [-1.5, 1.3, 0], l.root, 6); l.tail.rotation.z = .8; ball(.12, mane, [-1.95, 1.75, 0], l.root);
  l.head = group([1.3, 1.6, 0], l.root); const mn = ball(.75, mane, [0, 0, 0], l.head); mn.scale.set(.7, 1, 1); ball(.5, fur, [.25, 0, 0], l.head); for (const z of [-1, 1]) { ball(.08, mat('#111111'), [.6, .15, z * .18], l.head); ball(.12, fur, [.1, .45, z * .35], l.head); }
  ball(.07, mat('#3A2A1A'), [.74, 0, 0], l.head); l.mouth = box(.1, .08, .25, mat('#7A2A2A'), [.68, -.2, 0], l.head);
  return l;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.pot = group(); cyl(.75, .55, .9, mat('#C0602A', { rough: .8 }), [0, .45, 0], w.pot, 24); cyl(.8, .8, .12, mat('#A04000'), [0, .9, 0], w.pot, 24); cyl(.7, .7, .02, mat('#5D4037'), [0, .85, 0], w.pot, 24); const fl = cyl(.02, .02, .7, mat('#27AE60'), [.45, 1.2, -.3], w.pot, 6); ball(.12, mat('#F1C40F'), [.45, 1.56, -.3], w.pot);
  w.lions = [0, 1, 2].map(() => lion(k, k.scene));
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const LS = .26;
const ln = (w, i, x, y, z, ry, s = LS) => { const l = w.lions[i]; l.root.visible = true; l.root.position.set(x, y, z); l.root.rotation.set(0, ry, 0); l.root.scale.setScalar(s); l.mouth.scale.set(1, 1, 1); l.head.rotation.set(0, 0, 0); };
const roar = (l, a) => { l.mouth.scale.set(1, 1 + a * 3, 1 + a * .5); l.head.rotation.z = a * .2; };
const noLions = (w, from = 0) => w.lions.forEach((l, i) => { if (i >= from) l.root.visible = false; });
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '581',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY LIONS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'LIONS ARE TINY'],
  title: 'In this town, lions are tiny (Gary the ant and the cat)',
  description: 'A whole pride of tiny lions lived in a flower pot. They roared at the cat. The cat did not even blink. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'lion', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: ant-sized lions are made up. Quiz fact: lions are unique among cats in that they live in a group, called a pride (Encyclopaedia Britannica, "Lion" and "Why are lions unusual among cat species?").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, lions are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.32, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.32, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'pot'); w.cr.visible = false; noLions(w, 1); ln(w, 0, .75, 0, .8, Math.PI + .7); roar(w.lions[0], .6 + .4 * Math.sin(t * 8)); gy(w, -.7, 0, .5, -.2, t); },
    },
    {
      say: 'A whole pride lived in a flower pot.',
      show: ['floor', 'path', 'trees', 'fence', 'pot'], ...env,
      cam: { pos: [0, 2.2, 3.6], look: [0, 1.1, 0], fov: 44, to: { pos: [0, 2.2, 3.3], look: [0, 1.1, 0], fov: 42 } },
      update: (w, p, t) => { w.g.visible = false; w.cr.visible = false; w.pot.position.set(0, 0, 0); [[-.35, .1, -.6], [.05, .3, -1.4], [.4, .05, -2.4]].forEach(([x, z, ry], i) => { ln(w, i, x, .86, z, ry + .1 * Math.sin(t * 2 + i)); }); },
    },
    {
      say: 'They roared at the cat.',
      show: ['floor', 'path', 'trees', 'fence', 'pot'], ...env,
      cam: { pos: [-.6, 2.6, 5.6], look: [.3, 1.2, 0], fov: 50, to: { pos: [-.6, 2.6, 5.2], look: [.3, 1.2, 0], fov: 48 } },
      update: (w, p, t) => { w.g.visible = false; w.pot.position.set(-.6, 0, .4); [[-.9, .45], [-.55, .65], [-.25, .4]].forEach(([x, z], i) => { ln(w, i, x, .86, z, .3); roar(w.lions[i], .6 + .4 * Math.sin(t * 9 + i)); }); ctAt(w, 2, 0, -.4, Math.PI + .3, .4); w.c.head.rotation.z = -.2; },
    },
    {
      say: 'The cat did not even blink.',
      show: ['floor', 'path', 'trees', 'fence', 'pot'], ...env,
      cam: { pos: [1.4, 2.2, 4], look: [1.6, 1.4, -.4], fov: 44, to: { pos: [1.4, 2.2, 3.7], look: [1.6, 1.4, -.4], fov: 42 } },
      update: (w, p, t) => { w.g.visible = false; w.pot.position.set(-.6, 0, .4); [[-.9, .45], [-.55, .65], [-.25, .4]].forEach(([x, z], i) => { ln(w, i, x, .86, z, .3); roar(w.lions[i], .5 + .5 * Math.sin(t * 9 + i)); }); ctAt(w, 2, 0, -.4, Math.PI + .3, .4); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .7 : .5); w.c.head.rotation.z = -.05; },
    },
    {
      say: 'So they all took a nap on the cat.',
      show: ['floor', 'path', 'trees', 'fence', 'pot', 'g'], ...env,
      cam: { pos: [3.6, 2.6, 3.8], look: [2.2, 1, -.4], fov: 46, to: { pos: [3.4, 2.6, 3.4], look: [2.2, 1, -.4], fov: 44 } },
      update: (w, p, t) => { w.pot.position.set(-.6, 0, .4); ctAt(w, 2, 0, -.4, Math.PI + .3, .4); w.c.body.scale.set(1.4, .95 + .04 * Math.sin(t * 2), 1); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .3 : .2); w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const b = w.c.body.getWorldPosition(new T.Vector3()); [-.4, 0, .4].forEach((dx, i) => { ln(w, i, b.x + dx * .6, b.y + .42, b.z + dx * .8, Math.PI / 2 + .3, .2); w.lions[i].head.rotation.z = .3; }); gy(w, -1.3, 0, 1, 0, t); },
    },
    {
      say: 'Best home for tiny lions: a flower pot, a shoebox, or a sandbox? Comment below.',
      quiz: { q: 'Best home for tiny lions?', options: ['A flower pot', 'A shoebox', 'A sandbox'], answer: 'Fun fact: lions are the only cats that live in groups, called prides.' },
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.32, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.32, .5] } },
      update: (w, p, t) => { hide(w, 'pot'); w.cr.visible = false; noLions(w, 1); ln(w, 0, .75, 0, .8, Math.PI + .7); roar(w.lions[0], .5 + .4 * Math.sin(t * 8)); gy(w, -.7, 0, .5, -.2, t); },
    },
  ],
};
