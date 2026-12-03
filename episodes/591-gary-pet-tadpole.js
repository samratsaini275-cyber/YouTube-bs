// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary next to a puddle with a swimming tadpole.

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

// A tadpole facing +x: round dark body, big eyes, broad tail; legs grow and the tail shrinks with tad.grow / tad.tail.
function tadpole(k, parent) {
  const { mat, ball, cone, cyl, group } = k;
  const dk = mat('#4D5656', { rough: .5 });
  const t = { root: group([0, 0, 0], parent) };
  const b = ball(.4, dk, [0, .3, 0], t.root); b.scale.set(1.2, .8, .9);
  for (const z of [-.18, .18]) { ball(.12, mat('#FFFFFF'), [.3, .45, z], t.root); ball(.06, mat('#111111'), [.38, .46, z], t.root); }
  t.tail = group([-.4, .3, 0], t.root); const tl = cone(.28, 1.1, dk, [-.5, 0, 0], t.tail, 10); tl.rotation.z = Math.PI / 2; tl.scale.z = .25;
  t.legs = group([0, 0, 0], t.root); for (const z of [-1, 1]) { const l = cyl(.09, .07, .55, mat('#5D6D7E'), [-.2, .15, z * .5], t.legs, 6); l.rotation.x = z * 1.1; const f = ball(.13, mat('#5D6D7E'), [-.2, .05, z * .75], t.legs); f.scale.set(1.4, .5, 1); }
  return t;
}
function frog(k, parent) {
  const { mat, ball, box, group } = k;
  const gr = mat('#58D68D', { rough: .5 }), dk = mat('#239B56');
  const f = { root: group([0, 0, 0], parent) };
  const b = ball(.5, gr, [0, .45, 0], f.root); b.scale.set(1.2, .9, 1);
  for (const z of [-.25, .25]) { ball(.16, gr, [.35, .85, z], f.root); ball(.11, mat('#FFFFFF'), [.42, .9, z], f.root); ball(.055, mat('#111111'), [.5, .91, z], f.root); }
  f.smile = box(.04, .04, .4, mat('#1E8449'), [.55, .45, 0], f.root);
  for (const z of [-1, 1]) { const l = ball(.25, dk, [-.3, .2, z * .45], f.root); l.scale.set(1.5, .6, .8); ball(.12, dk, [.4, .08, z * .35], f.root); }
  return f;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.grass = group(); for (let i = 0; i < 40; i++) cone(.05, .6 + (i % 3) * .2, mat(i % 2 ? '#58D68D' : '#27AE60'), [-5 + (i % 20) * .5, .3, -1.6 - Math.floor(i / 20) * .5], w.grass, 4);
  w.puddle = cyl(1.3, 1.3, .02, mat('#5DADE2', { rough: .1, glow: .1 }), [0, .02, 0], k.scene, 32); w.puddle.scale.z = .7; w.puddle.castShadow = false;
  w.tp = tadpole(k, k.scene); w.fr = frog(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const tad = (w, x, z, ry, t, legs = 0, tail = 1, s = .7) => { const p = w.tp; p.root.visible = true; w.fr.root.visible = false; p.root.position.set(x, 0, z); p.root.rotation.set(0, ry, 0); p.root.scale.setScalar(s); p.legs.visible = legs > 0; p.legs.scale.setScalar(Math.max(.01, legs)); p.tail.scale.setScalar(Math.max(.01, tail)); p.tail.rotation.y = .5 * Math.sin(t * 10); };
const frg = (w, x, y, z, ry, t, s = .7) => { const f = w.fr; f.root.visible = true; w.tp.root.visible = false; f.root.position.set(x, y, z); f.root.rotation.set(0, ry, 0); f.root.scale.setScalar(s); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '591',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET TADPOLE',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET TADPOLE.'],
  title: 'Gary the ant got a pet tadpole',
  description: 'Its home is one puddle. Then it grew legs. Then its tail disappeared. Now it is a frog, and it hops right onto the cat. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'tadpole', 'frog', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: tadpoles breathe through gills instead of lungs; during metamorphosis the lungs develop, limbs appear and the tail is absorbed (Britannica Kids, "Frog"; Encyclopaedia Britannica, "Tadpole").',
  ],
  setup,
  scenes: [
    {
      say: 'Look at Gary\'s new pet tadpole.',
      show: ['floor', 'grass', 'puddle', 'g'], ...env,
      cam: { pos: [0, 2.6, 5.4], look: [0, 1.2, .3], fov: 44, to: { pos: [0, 2.6, 5], look: [0, 1.2, .3], fov: 42 } },
      update: (w, p, t) => { w.cr.visible = false; w.puddle.position.set(.5, .02, .1); gy(w, -1.1, 0, .6, -.2, t); tad(w, .5 + .3 * Math.cos(t), .1 + .2 * Math.sin(t), -t - Math.PI / 2, t); },
    },
    {
      say: 'Its home? One puddle.',
      show: ['floor', 'grass', 'puddle', 'g'], ...env,
      cam: { pos: [0, 3.2, 4.2], look: [.3, .2, 0], fov: 44, to: { pos: [0, 3.2, 3.8], look: [.3, .2, 0], fov: 42 } },
      update: (w, p, t) => { w.cr.visible = false; w.puddle.position.set(.4, .02, 0); gy(w, -1.3, 0, .4, -.4, t); tad(w, .4 + .5 * Math.cos(t * 1.4), .3 * Math.sin(t * 1.4), -t * 1.4 - Math.PI / 2, t); },
    },
    {
      say: 'Then it grew legs.',
      show: ['floor', 'grass', 'puddle', 'g'], ...env,
      cam: { pos: [.4, 1.8, 3.6], look: [.3, .4, 0], fov: 42, to: { pos: [.4, 1.8, 3.3], look: [.3, .4, 0], fov: 40 } },
      update: (w, p, t) => { w.cr.visible = false; w.puddle.position.set(.4, .02, 0); gy(w, -1.1, 0, .5, -.2, t); w.g.rotation.z = .1 * Math.sin(t * 6); tad(w, .4, 0, Math.PI + .5, t, Math.min(1, p * 1.6), 1, .9); },
    },
    {
      say: 'Then its tail disappeared.',
      show: ['floor', 'grass', 'puddle', 'g'], ...env,
      cam: { pos: [.4, 1.8, 3.6], look: [.3, .4, 0], fov: 42, to: { pos: [.4, 1.8, 3.3], look: [.3, .4, 0], fov: 40 } },
      update: (w, p, t) => { w.cr.visible = false; w.puddle.position.set(.4, .02, 0); gy(w, -1.1, 0, .5, -.2, t); tad(w, .4, 0, Math.PI + .5, t, 1, 1 - Math.min(1, p * 1.5), .9); },
    },
    {
      say: 'Now it\'s a frog. It hopped right onto the cat.',
      show: ['floor', 'grass', 'puddle', 'g'], ...env,
      cam: { pos: [.2, 2.4, 6], look: [.3, 1.2, 0], fov: 48, to: { pos: [.2, 2.4, 5.6], look: [.3, 1.2, 0], fov: 46 } },
      update: (w, p, t) => { w.puddle.position.set(-.6, .02, .4); ctAt(w, 1.4, 0, -.5, Math.PI + .3, .42); w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const h = w.c.head.localToWorld(new T.Vector3(0, 1.2, 0)); const f = Math.min(1, Math.max(0, (p - .4) * 2)); frg(w, -.6 + (h.x + .6) * f, Math.sin(f * Math.PI) * 1.6 + (h.y) * f, .4 + (h.z - .4) * f, -.5, t, .6); w.c.eyes.forEach((e, i) => e.scale.y = f >= 1 ? (i % 2 ? 2.2 : 1.5) : (i % 2 ? 1.6 : 1)); gy(w, -1.6, 0, 1, .3, t); },
    },
    {
      say: 'Best name for a pet tadpole: Squiggle, Puddles, or Ribbit? Comment below.',
      quiz: { q: 'Best name for a pet tadpole?', options: ['Squiggle', 'Puddles', 'Ribbit'], answer: 'Fun fact: tadpoles breathe with gills, then grow lungs as they turn into frogs.' },
      show: ['floor', 'grass', 'puddle', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.6, 5.4], look: [0, 1.2, .3], fov: 44, to: { pos: [-1.2, 2.6, 5.4], look: [0, 1.2, .3] } },
      update: (w, p, t) => { w.cr.visible = false; w.puddle.position.set(.5, .02, .1); gy(w, -1.1, 0, .6, -.2, t); tad(w, .5 + .3 * Math.cos(t), .1 + .2 * Math.sin(t), -t - Math.PI / 2, t); },
    },
  ],
};
