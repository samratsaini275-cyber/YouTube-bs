// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a grey pill bug.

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

// A grey pill bug facing +x: a dome of overlapping plates, little head with antennae, many small legs; rolled = a striped ball.
function pillbug(k, parent) {
  const { mat, ball, cyl, box, group } = k;
  const gr = mat('#7F8C8D', { rough: .5 }), dk = mat('#566573', { rough: .5 });
  const p = { root: group([0, 0, 0], parent) };
  p.flat = group([0, 0, 0], p.root);
  for (let i = 0; i < 7; i++) { const pl = ball(.42, i % 2 ? gr : dk, [.6 - i * .2, .2, 0], p.flat); pl.scale.set(.35, .55, 1); }
  p.head = group([.78, .15, 0], p.flat); ball(.18, dk, [0, 0, 0], p.head); for (const z of [-.08, .08]) { ball(.06, mat('#FFFFFF'), [.12, .06, z], p.head); ball(.03, mat('#111111'), [.16, .06, z], p.head); seg(k, [.1, .08, z], [.45, .3, z * 4], dk, p.head, .015); }
  p.legs = []; for (const z of [-1, 1]) for (let i = 0; i < 7; i++) { const l = cyl(.02, .02, .2, dk, [.55 - i * .18, .05, z * .32], p.flat, 4); l.rotation.x = z * .6; p.legs.push(l); }
  p.ballG = group([0, .32, 0], p.root); ball(.32, gr, [0, 0, 0], p.ballG); for (let i = 0; i < 4; i++) { const b = cyl(.322, .322, .04, dk, [0, 0, 0], p.ballG, 20); b.rotation.x = Math.PI / 2; b.rotation.y = i * Math.PI / 4; }
  return p;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.grass = group(); for (let i = 0; i < 40; i++) cone(.05, .6 + (i % 3) * .2, mat(i % 2 ? '#58D68D' : '#27AE60'), [-5 + (i % 20) * .5, .3, -1.6 - Math.floor(i / 20) * .5], w.grass, 4);
  w.lane = box(6, .03, .9, mat('#D4AC6E', { rough: .4 }), [0, .015, .5], k.scene);
  w.pins = group(); for (let i = 0; i < 6; i++) { const r = i < 1 ? 0 : i < 3 ? 1 : 2; const j = i < 1 ? 0 : i < 3 ? i - 1 : i - 3; const pn = group([2.2 + r * .25, 0, .5 + (j - r / 2) * .25], w.pins); cyl(.06, .08, .4, mat('#FDFEFE'), [0, .2, 0], pn, 10); cyl(.065, .065, .04, mat('#E74C3C'), [0, .3, 0], pn, 10); pn.userData.i = i; }
  w.home = group(); box(1.1, .8, .9, mat('#F5CBA7'), [0, .4, 0], w.home); const rf = cone(.85, .5, mat('#A04000'), [0, 1.05, 0], w.home, 4); rf.rotation.y = Math.PI / 4; box(.3, .45, .02, mat('#6E2C00'), [0, .23, .46], w.home);
  w.pb = pillbug(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const PB = .8;
const bug = (w, x, z, ry, t, rolled = false, spin = 0, s = PB) => { const p = w.pb; p.root.visible = true; p.root.position.set(x, 0, z); p.root.rotation.set(0, ry, 0); p.root.scale.setScalar(s); p.flat.visible = !rolled; p.ballG.visible = rolled; p.ballG.rotation.set(0, 0, -spin); p.legs.forEach((l, i) => l.rotation.z = rolled ? 0 : .3 * Math.sin(t * 18 + i)); };
const pinsUp = (w, knock = 0) => w.pins.children.forEach(pn => { const i = pn.userData.i; pn.rotation.set((i % 2 ? 1 : -1) * knock * .5, 0, -knock * (1.2 + (i % 3) * .2)); pn.position.y = 0; });
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '590',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET PILL BUG',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET PILL BUG.'],
  title: 'Gary the ant got a pet pill bug',
  description: 'Every time Gary says hi, it rolls up into a ball. So it makes a great bowling ball. Then the cat batted it, and it rolled all the way home. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'pillbug', 'rolypoly', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: the pill bug is a land-dwelling crustacean (an isopod, not an insect) that rolls itself up into a tiny ball when disturbed (Encyclopaedia Britannica, "Pill bug" and "Crustaceans").',
  ],
  setup,
  scenes: [
    {
      say: 'Look at Gary\'s new pet pill bug.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'lane', 'pins', 'home'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); bug(w, .7, .6, Math.PI + .6, t); },
    },
    {
      say: 'Every time he says hi, it rolls up.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 1.8, 4.2], look: [0, .6, .4], fov: 44, to: { pos: [0, 1.8, 3.9], look: [0, .6, .4], fov: 42 } },
      update: (w, p, t) => { hide(w, 'lane', 'pins', 'home'); w.cr.visible = false; gy(w, -.8, 0, .5, 0, t); const wave = p > .2 && p < .6; w.g.rotation.z = wave ? .2 * Math.sin(t * 12) : 0; bug(w, .6, .5, Math.PI, t, p > .45); },
    },
    {
      say: 'So it makes a great bowling ball. Strike!',
      show: ['floor', 'grass', 'g', 'lane', 'pins'], ...env,
      cam: { pos: [.2, 2, 5.4], look: [.6, .6, .4], fov: 48, to: { pos: [.4, 2, 5.2], look: [1.2, .6, .4], fov: 48 } },
      update: (w, p, t) => { hide(w, 'home', 'path'); w.cr.visible = false; gy(w, -1.5, 0, 1, .3, t); const f = Math.min(1, p * 1.4); bug(w, -.9 + f * 3.1, .5, 0, t, true, f * 18); pinsUp(w, f > .9 ? Math.min(1, (f - .9) * 10) : 0); },
    },
    {
      say: 'Then the cat batted it.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [.2, 2.2, 5.6], look: [.4, 1, 0], fov: 48, to: { pos: [.2, 2.2, 5.2], look: [.4, 1, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'lane', 'pins', 'home'); ctAt(w, -.6, 0, -.4, .3, .42); const hit = p > .45; w.c.paw.position.set(.8 + (hit ? .5 : .2 * Math.sin(t * 6)), .5, .9); const f = hit ? (p - .45) * 2 : 0; bug(w, .5 + f * 2.5, .6, 0, t, true, f * 12); gy(w, -1.6, 0, 1.1, 0, t); },
    },
    {
      say: 'It rolled all the way home.',
      show: ['floor', 'path', 'grass', 'home'], ...env,
      cam: { pos: [0, 1.8, 5], look: [.6, .6, 0], fov: 46, to: { pos: [.4, 1.8, 4.6], look: [1, .6, 0], fov: 44 } },
      update: (w, p, t) => { hide(w, 'lane', 'pins'); w.cr.visible = false; w.g.visible = false; w.home.position.set(2, 0, -.4); const f = Math.min(1, p * 1.3); bug(w, -1.6 + f * 3.2, .5, 0, t, f < 1, f * 14); },
    },
    {
      say: 'Best name for a pet pill bug: Roly, Pebble, or Marble? Comment below.',
      quiz: { q: 'Best name for a pet pill bug?', options: ['Roly', 'Pebble', 'Marble'], answer: 'Fun fact: pill bugs are not insects. They are crustaceans, like crabs.' },
      show: ['floor', 'path', 'grass', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'lane', 'pins', 'home'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); bug(w, .7, .6, Math.PI + .6, t); },
    },
  ],
};
