// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows an ant-sized sloth hanging from a twig next to Gary.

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

function sloth(k, parent) {
  const { mat, ball, cyl, cone, group } = k;
  const fur = mat('#8A7258', { rough: .9 }), face = mat('#E8D8B8'), dark = mat('#3A2A1A');
  const s = { root: group([0, 0, 0], parent) };
  s.body = group([0, 0, 0], s.root);
  const b = ball(1, fur, [0, 0, 0], s.body); b.scale.set(.9, 1.3, .8);
  s.head = group([0, 1.35, .25], s.body); ball(.55, fur, [0, 0, 0], s.head); const f = ball(.42, face, [0, -.02, .25], s.head); f.scale.set(1, .85, .7);
  for (const x of [-1, 1]) { const m = ball(.14, dark, [x * .17, .05, .52], s.head); m.scale.set(1.4, .7, .5); m.rotation.z = -x * .4; ball(.05, mat('#111111'), [x * .17, .07, .56], s.head); }
  ball(.07, dark, [0, -.1, .6], s.head); s.smile = cyl(.12, .12, .02, dark, [0, -.25, .55], s.head, 12); s.smile.rotation.x = Math.PI / 2; s.smile.scale.set(1, 1, .3);
  s.arms = [-1, 1].map(x => { const a = group([x * .6, .8, 0], s.body); cyl(.15, .12, 1.8, fur, [0, .9, 0], a, 8); for (let c = 0; c < 3; c++) { const cl = cone(.04, .3, mat('#D8C8A8'), [(c - 1) * .07, 1.9, .05], a, 5); cl.rotation.x = .6; } a.rotation.z = x * .25; a.userData.x = x; return a; });
  s.legs = [-1, 1].map(x => { const l = group([x * .45, -1, 0], s.body); cyl(.16, .13, 1.2, fur, [0, -.6, 0], l, 8); l.userData.x = x; return l; });
  return s;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.twig = group(); const tw = cyl(.03, .03, 1.4, mat('#6E4B2A'), [0, 0, 0], w.twig, 6); tw.rotation.z = Math.PI / 2; for (const x of [-.5, .5]) { const st = cyl(.03, .03, 1.2, mat('#6E4B2A'), [x, -.6, 0], w.twig, 6); }
  w.zz = group(); for (let i = 0; i < 3; i++) { const z = box(.12, .02, .02, mat('#FDFEFE', { glow: .6 }), [0, 0, 0], w.zz); z.userData.i = i; z.castShadow = false; }
  w.sl = sloth(k, k.scene); w.sr = w.sl.root;
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
// The tiny sloth hangs by its arms from point P (hands about 2.6 units above its body at scale 1).
const S = .18;
const hangAt = (w, P, ry, t, sway = .15) => { w.sr.visible = true; w.sr.scale.setScalar(S); w.sr.rotation.set(0, ry, sway * Math.sin(t * 1.2)); w.sr.position.set(P.x, P.y - 2.6 * S, P.z); w.sl.body.rotation.set(0, 0, 0); w.sl.arms.forEach(a => a.rotation.set(0, 0, a.userData.x * .12)); w.sl.legs.forEach(l => l.rotation.set(0, 0, 0)); };
const tip = (w) => { w.g.updateWorldMatrix(true, true); return w.g.localToWorld(new w.k.THREE.Vector3(.72, .76, .19)); };
const snooze = (w, P, t) => { w.zz.visible = true; w.zz.children.forEach(z => { const f = (t * .5 + z.userData.i / 3) % 1; z.position.set(P.x + .15 + f * .3, P.y + f * .5, P.z); z.scale.setScalar(1 + f); }); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '573',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY SLOTHS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'SLOTHS ARE TINY'],
  title: 'In this town, sloths are tiny (Gary the ant and the cat)',
  description: 'A tiny sloth hung from Gary\'s antenna and napped the whole way. Then the cat sniffed it. The sloth waved back, very slowly. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'sloth', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: ant-sized sloths are made up. Quiz fact: algae living in sloth fur give the animals a greenish tinge, especially in the rainy season (Encyclopaedia Britannica, "Sloth" and "Three-toed sloth").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, sloths are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'g', 'twig'], ...env,
      cam: { pos: [0, 4.2, 5.8], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 4.2, 5.4], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'zz'); w.cr.visible = false; w.twig.position.set(.75, 1.4, .5); hangAt(w, { x: .6, y: 1.4, z: .5 }, 0, t); w.sl.smile.scale.set(1.3, 1, .3); gy(w, -.6, 0, .6, -.2, t); },
    },
    {
      say: 'One hung from Gary\'s antenna.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.6, 2.4, 4.4], look: [0, .9, .5], fov: 44, to: { pos: [.6, 2.4, 4], look: [0, .9, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'twig', 'zz'); w.cr.visible = false; gy(w, -.4, 0, .5, .3, t); hangAt(w, tip(w), .3, t); },
    },
    {
      say: 'It napped the whole way.',
      show: ['floor', 'path', 'trees', 'fence', 'g', 'zz'], ...env,
      cam: { pos: [0, 2.6, 5], look: [0, .9, .5], fov: 44, to: { pos: [.4, 2.6, 4.8], look: [.4, .9, .5], fov: 44 } },
      update: (w, p, t) => { hide(w, 'twig'); w.cr.visible = false; gy(w, -1.2 + p * 1.6, 0, .5, 0, t, true); const P = tip(w); hangAt(w, P, 0, t, .3); w.sl.smile.scale.set(.6, 1, .3); snooze(w, { x: P.x, y: P.y - .25, z: P.z + .1 }, t); },
    },
    {
      say: 'Then the cat sniffed it.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.4, 2.2, 5.4], look: [.4, 1, 0], fov: 48, to: { pos: [.4, 2.2, 5], look: [.4, 1, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'twig', 'zz'); gy(w, -.6, 0, .6, 0, t); hangAt(w, tip(w), 0, t, .05); const f = Math.min(1, p * 1.4); ctAt(w, 1.8 - f * .4, 0, .2, Math.PI, .3); w.c.head.rotation.z = -.2 * f; },
    },
    {
      say: 'The sloth waved back. Very, very slowly.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.2, 1.6, 3.6], look: [.2, .9, .5], fov: 44, to: { pos: [.2, 1.6, 3.3], look: [.2, .9, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'twig', 'zz'); gy(w, -.6, 0, .6, 0, t); hangAt(w, tip(w), .6, t, .03); w.sl.arms[1].rotation.set(0, 0, .12 + Math.min(1, p) * 1.8); w.sl.smile.scale.set(1.4, 1, .3); ctAt(w, 1.7, 0, .2, Math.PI, .32); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2 : 1.4); },
    },
    {
      say: 'Best tiny sloth job: a keychain, a hair clip, or an alarm clock? Comment below.',
      quiz: { q: 'Best job for a tiny sloth?', options: ['A keychain', 'A hair clip', 'An alarm clock'], answer: 'Fun fact: algae can grow in sloth fur and make it look a little green.' },
      show: ['floor', 'path', 'trees', 'fence', 'g', 'twig'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 4.2, 5.8], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 4.2, 5.8], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'zz'); w.cr.visible = false; w.twig.position.set(.75, 1.4, .5); hangAt(w, { x: .6, y: 1.4, z: .5 }, 0, t); gy(w, -.6, 0, .6, -.2, t); },
    },
  ],
};
