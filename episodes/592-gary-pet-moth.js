// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary at night with a fuzzy moth fluttering beside him.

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

// A fuzzy cartoon moth facing +x: plump body, big eyes, feathery antennae, broad dusty wings.
function moth(k, parent) {
  const { mat, ball, box, group } = k;
  const fz = mat('#C9B79C', { rough: 1 }), dk = mat('#8D7B68', { rough: 1 });
  const m = { root: group([0, 0, 0], parent) };
  const b = ball(.3, fz, [0, 0, 0], m.root); b.scale.set(1.7, 1, 1);
  m.head = group([.45, .08, 0], m.root); ball(.2, fz, [0, 0, 0], m.head); for (const z of [-.1, .1]) { ball(.08, mat('#111111', { glow: .1 }), [.14, .06, z], m.head); }
  for (const z of [-1, 1]) { const a = [.1, .15, z * .06], c = [.45, .6, z * .35]; seg(k, a, c, dk, m.head, .015); for (let i = 1; i < 6; i++) { const q = i / 6; const p = [a[0] + (c[0] - a[0]) * q, a[1] + (c[1] - a[1]) * q, a[2] + (c[2] - a[2]) * q]; seg(k, p, [p[0] - .08, p[1] + .02, p[2] + z * .08], dk, m.head, .008); } }
  m.wings = [-1, 1].map(z => { const g = group([-.05, .15, z * .15], m.root); const w1 = box(.9, .03, .8, dk, [-.1, 0, z * .4], g); const sp = ball(.12, mat('#5D4E37'), [-.1, .03, z * .45], g); sp.scale.y = .2; g.userData.z = z; return g; });
  return m;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#4A6B3A', 0);
  w.lamp = group(); cyl(.06, .08, 2.4, mat('#566573'), [0, 1.2, 0], w.lamp, 8); w.bulb = ball(.3, mat('#F9E79F', { glow: 2 }), [0, 2.55, 0], w.lamp); cone(.4, .3, mat('#566573'), [0, 2.8, 0], w.lamp, 12);
  w.sock = group(); const sk = box(.35, .5, .2, mat('#E74C3C', { rough: 1 }), [0, .25, 0], w.sock); box(.45, .15, .2, mat('#E74C3C', { rough: 1 }), [.08, .05, 0], w.sock); w.hole = ball(.06, mat('#2C2C2C'), [.1, .32, .1], w.sock);
  w.beam = cone(.6, 2.4, mat('#FCF3CF', { glow: .6, opacity: .35 }), [0, 0, 0], k.scene, 16); w.beam.castShadow = false;
  w.mt = moth(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const MS = .7;
const mth = (w, x, y, z, ry, t, flap = true, s = MS) => { const m = w.mt; m.root.visible = true; m.root.position.set(x, y, z); m.root.rotation.set(0, ry, 0); m.root.scale.setScalar(s); m.wings.forEach(g => g.rotation.x = flap ? g.userData.z * .6 * Math.sin(t * 30) : g.userData.z * -.3); };
const night = { sky: '#1B2A4A', lightAt: [2, 6, 4], lightDist: 16 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '592',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET MOTH',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET MOTH.'],
  title: 'Gary the ant got a pet moth',
  description: 'It circles the lamp all night. It nibbled a hole in Gary\'s sock. Then the cat switched on a flashlight, and the moth followed the cat everywhere. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'moth', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: most moths have thick or feathery antennae, while butterflies have thin, club-tipped antennae (Encyclopaedia Britannica, "What\'s the difference between moths and butterflies?" and "Butterfly").',
  ],
  setup,
  scenes: [
    {
      say: 'Look at Gary\'s new pet moth.',
      show: ['floor', 'g'], ...night,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'lamp', 'sock', 'beam'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); mth(w, .7, .9 + .1 * Math.sin(t * 3), .6, Math.PI + .7, t); },
    },
    {
      say: 'It circles the lamp all night.',
      show: ['floor', 'g', 'lamp'], ...night,
      cam: { pos: [0, 2.6, 6], look: [0, 1.8, 0], fov: 48, to: { pos: [0, 2.6, 5.6], look: [0, 1.8, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'sock', 'beam'); w.cr.visible = false; w.lamp.position.set(.4, 0, -.4); const a = t * 3; mth(w, .4 + Math.cos(a) * .7, 2.5 + .15 * Math.sin(a * 2), -.4 + Math.sin(a) * .7, -a - Math.PI / 2, t, true, .5); gy(w, -1, 0, .8, .3, t); w.g.rotation.z = .1 * Math.sin(t * 2); },
    },
    {
      say: 'Snack time? It nibbled a hole in Gary\'s sock.',
      show: ['floor', 'g', 'sock'], ...night,
      cam: { pos: [.2, 1.5, 3.6], look: [.2, .5, .3], fov: 42, to: { pos: [.2, 1.5, 3.3], look: [.2, .5, .3], fov: 40 } },
      update: (w, p, t) => { hide(w, 'lamp', 'beam'); w.cr.visible = false; w.sock.position.set(.4, 0, .2); w.hole.scale.setScalar(.3 + Math.min(1, p * 1.5) * 1.5); mth(w, .55, .62, .4, Math.PI + .4, t, false, .45); w.mt.head.rotation.z = .2 * Math.abs(Math.sin(t * 10)); gy(w, -.9, 0, .6, 0, t); },
    },
    {
      say: 'Then the cat switched on a flashlight.',
      show: ['floor', 'g', 'beam'], ...night,
      cam: { pos: [.2, 2.4, 6], look: [.2, 1.2, 0], fov: 48, to: { pos: [.2, 2.4, 5.6], look: [.2, 1.2, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'lamp', 'sock'); ctAt(w, -.6, 0, -.4, .3, .42); w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const pw = w.c.paw.getWorldPosition(new T.Vector3()); w.beam.visible = p > .3; w.beam.position.set(pw.x + 1.2, pw.y + .3, pw.z); w.beam.rotation.set(0, 0, Math.PI / 2); mth(w, 1.2 + (p > .3 ? (p - .3) * 1.5 : 0), 1.3, .3, Math.PI, t, true, .45); gy(w, 1.8, 0, 1.1, Math.PI - .3, t); },
    },
    {
      say: 'Now the moth follows the cat everywhere.',
      show: ['floor', 'g', 'beam'], ...night,
      cam: { pos: [0, 2.6, 6.6], look: [.4, 1.2, 0], fov: 50, to: { pos: [.6, 2.6, 6.6], look: [1, 1.2, 0], fov: 50 } },
      update: (w, p, t) => { hide(w, 'lamp', 'sock'); const x = -1 + p * 2.4; ctAt(w, x, Math.abs(Math.sin(t * 8)) * .1, -.4, 0, .42); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.2 : .9); w.cr.updateWorldMatrix(true, true); const hd = w.c.head.getWorldPosition(new w.k.THREE.Vector3()); w.beam.visible = false; mth(w, hd.x + .3 * Math.cos(t * 6), hd.y + .5 + .1 * Math.sin(t * 9), hd.z + .3 * Math.sin(t * 6), -t * 6, t, true, .4); gy(w, -1.8, 0, .9, 0, t); },
    },
    {
      say: 'Best name for a pet moth: Dusty, Lampy, or Nightlight? Comment below.',
      quiz: { q: 'Best name for a pet moth?', options: ['Dusty', 'Lampy', 'Nightlight'], answer: 'Fun fact: most moths have feathery antennae. Butterflies have club-tipped ones.' },
      show: ['floor', 'g'], sky: '#274B73', lightAt: [2, 8, 6], lightDist: 20,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'lamp', 'sock', 'beam'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); mth(w, .7, .9 + .1 * Math.sin(t * 3), .6, Math.PI + .7, t); },
    },
  ],
};
