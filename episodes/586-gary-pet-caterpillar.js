// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a big green caterpillar.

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

// A green caterpillar: a chain of segments with a round head (faces +x), little shoes, and a butterfly form for the twist.
function caterpillar(k, parent) {
  const { mat, ball, cyl, box, group } = k;
  const gr = mat('#58D68D', { rough: .7 }), dk = mat('#239B56');
  const c = { root: group([0, 0, 0], parent) };
  c.segs = []; for (let i = 0; i < 7; i++) { const sgm = ball(.32, i % 2 ? gr : dk, [-i * .42, .32, 0], c.root); c.segs.push(sgm); }
  c.head = group([.42, .45, 0], c.root); ball(.4, gr, [0, 0, 0], c.head); for (const z of [-.15, .15]) { ball(.1, mat('#FFFFFF'), [.3, .12, z], c.head); ball(.05, mat('#111111'), [.38, .12, z], c.head); const an = cyl(.02, .02, .4, dk, [.05, .45, z], c.head, 6); an.rotation.x = z * 1.5; }
  c.smile = box(.05, .04, .16, mat('#7B241C'), [.37, -.12, 0], c.head);
  c.shoes = group([0, 0, 0], c.root); for (let i = 0; i < 7; i++) for (const z of [-.25, .25]) box(.3, .12, .16, mat('#E74C3C'), [-i * .42, .06, z * 1.3], c.shoes);
  c.shoes.visible = false;
  return c;
}
function butterfly(k, parent) {
  const { mat, ball, box, group } = k;
  const b = { root: group([0, 0, 0], parent) };
  const bd = ball(.12, mat('#4A235A'), [0, 0, 0], b.root); bd.scale.set(1, 1, 4);
  b.wings = [-1, 1].map(s => { const g = group([s * .08, 0, 0], b.root); const w1 = box(.9, .03, .7, mat('#F39C12'), [s * .45, 0, .2], g); const w2 = box(.6, .03, .5, mat('#AF7AC5'), [s * .32, 0, -.35], g); g.userData.s = s; return g; });
  return b;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.grass = group(); for (let i = 0; i < 40; i++) cone(.05, .6 + (i % 3) * .2, mat(i % 2 ? '#58D68D' : '#27AE60'), [-5 + (i % 20) * .5, .3, -1.6 - Math.floor(i / 20) * .5], w.grass, 4);
  w.leaf = group(); const lf = ball(.8, mat('#2ECC71', { rough: .6 }), [0, .05, 0], w.leaf); lf.scale.set(1.4, .06, .8); box(1.6, .03, .05, mat('#1E8449'), [0, .1, 0], w.leaf);
  w.twig = group(); const tw = cyl(.05, .05, 3, mat('#6E4B2A'), [0, 2.4, 0], w.twig, 6); tw.rotation.z = Math.PI / 2; for (const x of [-1.4, 1.4]) cyl(.06, .06, 2.4, mat('#6E4B2A'), [x, 1.2, 0], w.twig, 6);
  w.pod = group(); const pd = ball(.35, mat('#A9CCE3', { rough: .8 }), [0, -.5, 0], w.pod); pd.scale.set(1, 1.8, 1); cyl(.02, .02, .3, mat('#6E4B2A'), [0, -.05, 0], w.pod, 4);
  w.cp = caterpillar(k, k.scene); w.bf = butterfly(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const cat2 = (w, x, z, ry, t, crawl = true, s = .7) => { const c = w.cp; c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.set(0, ry, 0); c.root.scale.setScalar(s); c.segs.forEach((g, i) => g.position.y = .32 + (crawl ? .12 * Math.max(0, Math.sin(t * 6 - i * .8)) : 0)); c.head.rotation.set(0, 0, crawl ? .1 * Math.sin(t * 6) : 0); };
const fly = (w, x, y, z, t, s = .9) => { const b = w.bf; b.root.visible = true; b.root.position.set(x, y + .1 * Math.sin(t * 3), z); b.root.scale.setScalar(s); b.root.rotation.set(.3, -.4, 0); b.wings.forEach(g => g.rotation.z = g.userData.s * .7 * Math.sin(t * 14)); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '586',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET CATERPILLAR',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET CATERPILLAR.'],
  title: 'Gary the ant got a pet caterpillar',
  description: 'It finished a whole leaf for a snack. It needs so many shoes. Then it wrapped itself up for a nap, and woke up as something else. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'caterpillar', 'butterfly', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: like all insects, caterpillars have three pairs of true, jointed legs on the thorax, and most species also have several pairs of fleshy prolegs on the abdomen (Encyclopaedia Britannica, "How Many Legs Does a Caterpillar Have?").',
  ],
  setup,
  scenes: [
    {
      say: 'Look! Gary got a pet caterpillar.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leaf', 'twig', 'pod'); w.bf.root.visible = false; w.cr.visible = false; gy(w, -1, 0, .3, -.2, t); cat2(w, .9, .3, Math.PI + .7, t, true, .6); },
    },
    {
      say: 'Snack time? It finished a whole leaf.',
      show: ['floor', 'path', 'grass', 'g', 'leaf'], ...env,
      cam: { pos: [0, 2, 4.6], look: [0, .7, .4], fov: 44, to: { pos: [0, 2, 4.2], look: [0, .7, .4], fov: 42 } },
      update: (w, p, t) => { hide(w, 'twig', 'pod'); w.bf.root.visible = false; w.cr.visible = false; w.leaf.position.set(.6, 0, .4); w.leaf.scale.setScalar(Math.max(.05, 1 - p * 1.1)); cat2(w, .1, .4, -.2, t, false); w.cp.head.rotation.z = .2 * Math.abs(Math.sin(t * 10)); gy(w, -1.3, 0, .9, .2, t); },
    },
    {
      say: 'Shoes? It needs so many.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 1.6, 4.2], look: [-.4, .5, .5], fov: 44, to: { pos: [0, 1.6, 3.9], look: [-.4, .5, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leaf', 'twig', 'pod'); w.bf.root.visible = false; w.cr.visible = false; cat2(w, .9, .5, 0, t); w.cp.shoes.visible = true; w.cp.shoes.children.forEach((s, i) => s.visible = i < Math.floor(p * 15)); gy(w, -1.4, 0, .7, 0, t); w.g.rotation.z = .1 * Math.sin(t * 5); },
    },
    {
      say: 'Then it wrapped itself up for a nap.',
      show: ['floor', 'path', 'grass', 'g', 'twig', 'pod'], ...env,
      cam: { pos: [0, 2.4, 5.2], look: [0, 1.6, 0], fov: 46, to: { pos: [0, 2.4, 4.8], look: [0, 1.6, 0], fov: 44 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.bf.root.visible = false; w.cr.visible = false; w.cp.root.visible = false; w.twig.position.set(0, 0, -.4); w.pod.position.set(.2, 2.35, -.4); w.pod.rotation.z = .08 * Math.sin(t * 1.5); w.pod.scale.setScalar(Math.min(1, .3 + p * 1.5)); gy(w, -.9, 0, .6, .3, t); },
    },
    {
      say: 'It woke up as a butterfly. The cat was very confused.',
      show: ['floor', 'path', 'grass', 'g', 'twig'], ...env,
      cam: { pos: [0, 2.6, 6.4], look: [.2, 1.6, 0], fov: 50, to: { pos: [0, 2.6, 6], look: [.2, 1.6, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'leaf', 'pod'); w.cp.root.visible = false; w.twig.position.set(0, 0, -.4); fly(w, .1 + .5 * Math.sin(p * 3), 1.6 + p * .2, .2, t, .7); ctAt(w, 1.6, 0, .2, Math.PI + .3, .4); w.c.head.rotation.z = -.4; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.2 : 1.5); w.c.head.rotation.x = .2 * Math.sin(t * 2); gy(w, -1.2, 0, .8, .3, t); },
    },
    {
      say: 'Best name for a pet caterpillar: Wiggles, Noodle, or Sprout? Comment below.',
      quiz: { q: 'Best name for a pet caterpillar?', options: ['Wiggles', 'Noodle', 'Sprout'], answer: 'Fun fact: caterpillars have six real legs, plus extra stubby ones called prolegs.' },
      show: ['floor', 'path', 'grass', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'leaf', 'twig', 'pod'); w.bf.root.visible = false; w.cr.visible = false; gy(w, -1, 0, .3, -.2, t); cat2(w, .9, .3, Math.PI + .7, t, true, .6); },
    },
  ],
};
