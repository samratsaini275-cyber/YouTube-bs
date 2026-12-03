// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a brown cricket his own size.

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

// A brown cartoon cricket facing +x: long body, round head, long antennae, big folded hind legs.
function cricket(k, parent) {
  const { mat, ball, box, group } = k;
  const br = mat('#8E5B2B', { rough: .6 }), dk = mat('#5D4037');
  const c = { root: group([0, 0, 0], parent) };
  c.body = group([0, .55, 0], c.root);
  const b = ball(.5, br, [0, 0, 0], c.body); b.scale.set(1.8, .7, .7);
  c.head = group([.95, .12, 0], c.body); ball(.33, br, [0, 0, 0], c.head); for (const z of [-.17, .17]) { ball(.11, mat('#FFFFFF'), [.2, .1, z], c.head); ball(.055, mat('#111111'), [.28, .1, z], c.head); seg(k, [.15, .22, z], [-.6, 1.3, z * 4], dk, c.head, .015); }
  c.mouth = box(.04, .04, .14, mat('#3E2723'), [.3, -.12, 0], c.head);
  c.wing = ball(.45, dk, [-.15, .22, 0], c.body); c.wing.scale.set(1.7, .35, .55);
  c.hind = [-1, 1].map(z => { const g = group([-.3, 0, z * .32], c.body); seg(k, [0, 0, 0], [-.4, .55, 0], br, g, .07); seg(k, [-.4, .55, 0], [-.9, -.55, 0], br, g, .05); g.userData.z = z; return g; });
  c.front = [-1, 1].map(z => { const g = group([.6, -.1, z * .25], c.body); seg(k, [0, 0, 0], [.1, -.45, z * .1], br, g, .04); const ear = ball(.05, mat('#F5CBA7'), [.06, -.25, z * .06], g); g.userData.z = z; return g; });
  return c;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.grass = group(); for (let i = 0; i < 40; i++) cone(.05, .6 + (i % 3) * .2, mat(i % 2 ? '#58D68D' : '#27AE60'), [-5 + (i % 20) * .5, .3, -1.6 - Math.floor(i / 20) * .5], w.grass, 4);
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.6], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.6], w.fence);
  w.bed = group(); box(1.8, .25, 1, mat('#5DADE2'), [0, .2, 0], w.bed); box(.5, .2, .8, mat('#FDFEFE'), [-.6, .4, 0], w.bed);
  w.notes = group(); for (let i = 0; i < 4; i++) { const n = ball(.06, mat('#F9E79F', { glow: .9 }), [0, 0, 0], w.notes); n.userData.i = i; n.castShadow = false; }
  w.muffs = group(); for (const z of [-1, 1]) { const m = ball(.12, mat('#E74C3C', { rough: .9 }), [0, 0, 0], w.muffs); m.userData.z = z; }
  w.cr2 = cricket(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const CS = .6;
const crk = (w, x, y, z, ry, t, s = CS) => { const c = w.cr2; c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); c.root.scale.setScalar(s); c.body.rotation.set(0, 0, 0); c.hind.forEach(g => g.rotation.z = 0); c.mouth.scale.set(1, 1, 1); };
const chirp = (w, t) => { const c = w.cr2; c.wing.rotation.x = .25 * Math.sin(t * 40); c.root.updateWorldMatrix(true, true); const T = w.k.THREE; const p = c.body.localToWorld(new T.Vector3(-.2, .5, 0)); w.notes.visible = true; w.notes.children.forEach(n => { const f = (t * .9 + n.userData.i / 4) % 1; n.position.set(p.x - .3 + f * .6, p.y + f * .9, p.z); n.scale.setScalar(1 + f); }); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const night = { sky: '#1B2A4A', lightAt: [2, 6, 4], lightDist: 14 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '587',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET CRICKET',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET CRICKET.'],
  title: 'Gary the ant got a pet cricket',
  description: 'It chirps all night. It jumps right over the fence. Its ear muffs go on its knees. And then the cat tries to catch it. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'cricket', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: in crickets, the hearing (tympanic) organs are on the front legs, at the base of the front tibiae (Encyclopaedia Britannica, "Orthopteran: Sound production and hearing" and "Annotated classification").',
  ],
  setup,
  scenes: [
    {
      say: 'Look! Gary got a pet cricket.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'bed', 'notes', 'muffs', 'fence'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); crk(w, .7, 0, .5, Math.PI + .5, t); },
    },
    {
      say: 'Bedtime? It chirps all night.',
      show: ['floor', 'g', 'bed', 'notes'], ...night,
      cam: { pos: [.2, 2.6, 6], look: [.2, .9, 0], fov: 46, to: { pos: [.2, 2.6, 5.6], look: [.2, .9, 0], fov: 44 } },
      update: (w, p, t) => { hide(w, 'muffs', 'path', 'grass', 'fence'); w.cr.visible = false; w.bed.position.set(-.3, 0, 0); gy(w, -.3, .33, 0, 0, t); w.g.rotation.z = .08 * Math.sin(t * 9); crk(w, 1.1, 0, .5, -2.2, t, .5); chirp(w, t); },
    },
    {
      say: 'Fetch? It jumps right over the fence.',
      show: ['floor', 'path', 'grass', 'fence', 'g'], ...env,
      cam: { pos: [.4, 2.4, 6.2], look: [0, 1.2, -1], fov: 48, to: { pos: [.4, 2.6, 6.2], look: [0, 1.6, -1.4], fov: 48 } },
      update: (w, p, t) => { hide(w, 'bed', 'notes', 'muffs'); w.cr.visible = false; gy(w, -.6, 0, .8, -.6, t); const f = Math.min(1, Math.max(0, (p - .15) * 1.5)); crk(w, .5 - f * .4, Math.sin(f * Math.PI) * 2.6, .3 - f * 4, Math.PI / 2, t, .5); w.cr2.hind.forEach(g => g.rotation.z = f > 0 && f < .2 ? -.8 : 0); },
    },
    {
      say: 'Ear muffs? They go on its knees.',
      show: ['floor', 'path', 'grass', 'g', 'muffs'], ...env,
      cam: { pos: [.6, 1.3, 2.8], look: [.4, .5, .3], fov: 42, to: { pos: [.6, 1.3, 2.5], look: [.4, .5, .3], fov: 40 } },
      update: (w, p, t) => { hide(w, 'bed', 'notes', 'fence'); w.cr.visible = false; crk(w, .3, 0, .3, -1.1, t); w.cr2.root.updateWorldMatrix(true, true); const T = w.k.THREE; w.muffs.children.forEach((m, i) => m.position.copy(w.cr2.front[i].localToWorld(new T.Vector3(.06, -.25, m.userData.z * .06)))); w.cr2.head.rotation.z = .15 * Math.sin(t * 3); gy(w, -1.2, 0, .5, .3, t); },
    },
    {
      say: 'Then the cat tried to catch it. It hopped onto the cat\'s head.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [.2, 2.4, 6.4], look: [.2, 1.3, 0], fov: 50, to: { pos: [.2, 2.4, 6], look: [.2, 1.3, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'bed', 'notes', 'muffs', 'fence'); ctAt(w, -.3, 0, -.5, .2, .45); const f = Math.min(1, Math.max(0, (p - .45) * 2.2)); w.c.paw.position.set(.8 + (p < .45 ? .4 * Math.sin(t * 10) : 0), .5 + (p < .45 ? .5 : 0), .9); w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const h = w.c.head.localToWorld(new T.Vector3(0, 1.2, 0)); crk(w, 1.2 + (h.x - 1.2) * f, Math.sin(f * Math.PI) * 1.4 + (h.y) * f, .6 + (h.z - .6) * f, Math.PI, t, .4); w.c.eyes.forEach((e, i) => e.scale.y = f >= 1 ? (i % 2 ? 2.2 : 1.5) : (i % 2 ? 1.6 : 1)); w.c.head.rotation.x = f >= 1 ? .15 * Math.sin(t * 6) : 0; gy(w, 1.6, 0, 1.1, Math.PI - .3, t); },
    },
    {
      say: 'Best cricket name: Chirpy, Hopper, or Pip? Comment below.',
      quiz: { q: 'Best name for a pet cricket?', options: ['Chirpy', 'Hopper', 'Pip'], answer: 'Fun fact: crickets hear with ears on their front legs.' },
      show: ['floor', 'path', 'grass', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'bed', 'notes', 'muffs', 'fence'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); crk(w, .7, 0, .5, Math.PI + .5, t); },
    },
  ],
};
