// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows an ant-sized white bunny hopping next to Gary.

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

function bunny(k, parent) {
  const { mat, ball, cyl, group } = k;
  const fur = mat('#F4EFE8', { rough: .9 }), pink = mat('#FFB6C8');
  const b = { root: group([0, 0, 0], parent) };
  const body = ball(1, fur, [0, 1, 0], b.root); body.scale.set(1.2, 1, 1);
  b.head = group([0, 2.2, .55], b.root); ball(.65, fur, [0, 0, 0], b.head);
  b.ears = [-1, 1].map(s => { const e = group([s * .25, .5, -.1], b.head); const o = ball(.22, fur, [0, .6, 0], e); o.scale.set(1, 3, .6); const i = ball(.12, pink, [0, .6, .1], e); i.scale.set(1, 2.8, .4); e.rotation.z = s * -.15; return e; });
  for (const s of [-1, 1]) { ball(.12, mat('#111111'), [s * .28, .12, .55], b.head); ball(.04, mat('#FFFFFF', { glow: .5 }), [s * .28 + .04, .17, .65], b.head); }
  b.nose = ball(.08, pink, [0, -.05, .65], b.head);
  b.teeth = k.box(.16, .14, .04, mat('#FFFFFF'), [0, -.25, .6], b.head);
  for (const s of [-1, 1]) { const f = ball(.35, fur, [s * .55, .25, .6], b.root); f.scale.set(.8, .6, 1.4); }
  ball(.3, fur, [0, .9, -1.05], b.root);
  return b;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  // A big carrot lying on its side, with a round door and a window.
  w.carrot = group(); const cr = cone(.55, 2.6, mat('#E67E22', { rough: .7 }), [0, .55, 0], w.carrot, 16); cr.rotation.z = Math.PI / 2; for (let i = 0; i < 4; i++) { const lf = cone(.12, .9, mat('#27AE60'), [-1.55, .7 + (i % 2) * .15, (i - 1.5) * .15], w.carrot, 6); lf.rotation.z = Math.PI / 2 + .5 + i * .1; }
  const dr = cyl(.24, .24, .03, mat('#5D4037'), [-.45, .5, .5], w.carrot, 16); dr.rotation.x = Math.PI / 2; w.door = dr;
  w.bite = ball(.28, mat('#F5CBA7'), [.55, .62, .25], w.carrot); w.bite.scale.set(1, .9, .5);
  w.bn = bunny(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const BS = .2;
const bun = (w, x, y, z, ry, t, hopping = false, s = BS) => { const b = w.bn; b.root.visible = true; b.root.position.set(x, y + (hopping ? Math.abs(Math.sin(t * 7)) * .35 : 0), z); b.root.rotation.set(0, ry, 0); b.root.scale.setScalar(s); b.ears.forEach((e, i) => e.rotation.z = (i ? 1 : -1) * -.15 + .1 * Math.sin(t * 4 + i)); b.head.rotation.set(0, 0, 0); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '578',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY BUNNIES',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'BUNNIES ARE TINY'],
  title: 'In this town, bunnies are tiny (Gary the ant and the cat)',
  description: 'A tiny bunny lived inside a carrot and nibbled its own house. Then the cat saw it. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'bunny', 'rabbit', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: ant-sized bunnies are made up. Quiz fact: rabbits are lagomorphs, not rodents; lagomorphs have a second pair of small peglike incisors behind the large upper front teeth (Encyclopaedia Britannica, "Lagomorph").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, bunnies are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.25, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.25, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'carrot'); w.cr.visible = false; bun(w, .6, 0, .8, -.4, t, true); gy(w, -.7, 0, .5, -.2, t); },
    },
    {
      say: 'One lived inside a carrot.',
      show: ['floor', 'path', 'trees', 'fence', 'carrot'], ...env,
      cam: { pos: [-.2, 1.8, 4.2], look: [-.2, .6, 0], fov: 44, to: { pos: [-.2, 1.8, 3.8], look: [-.2, .6, 0], fov: 42 } },
      update: (w, p, t) => { w.g.visible = false; w.cr.visible = false; w.carrot.position.set(0, 0, 0); w.bite.visible = false; const f = Math.min(1, p * 1.5); bun(w, -.45, .3, .45 + f * .25, 0, t, false, .16); },
    },
    {
      say: 'It nibbled its own house.',
      show: ['floor', 'path', 'trees', 'fence', 'carrot', 'g'], ...env,
      cam: { pos: [.6, 1.8, 4], look: [.3, .6, 0], fov: 44, to: { pos: [.6, 1.8, 3.6], look: [.3, .6, 0], fov: 42 } },
      update: (w, p, t) => { w.cr.visible = false; w.carrot.position.set(0, 0, 0); w.bite.visible = p > .3; w.bite.scale.set(1 + p * .5, .9, .5); bun(w, .7, 0, .75, -.3, t, false, .18); w.bn.head.rotation.x = .2 * Math.abs(Math.sin(t * 10)); gy(w, -1.4, 0, .9, .2, t); w.g.rotation.z = .1 * Math.sin(t * 3); },
    },
    {
      say: 'Then the cat saw it.',
      show: ['floor', 'path', 'trees', 'fence', 'carrot', 'g'], ...env,
      cam: { pos: [0, 2.4, 6], look: [.4, 1, 0], fov: 50, to: { pos: [0, 2.4, 5.6], look: [.4, 1, 0], fov: 48 } },
      update: (w, p, t) => { w.carrot.position.set(-1, 0, -.4); w.bite.visible = true; bun(w, .3, 0, .9, 0, t, false, .2); w.bn.ears.forEach(e => e.rotation.z *= .3); ctAt(w, 1.5, 0, -.4, Math.PI + .4, .36); w.c.head.rotation.z = -.3; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2 : 1.4); gy(w, -1.7, 0, 1, 0, t); },
    },
    {
      say: 'The bunny hopped right over the cat.',
      show: ['floor', 'path', 'trees', 'fence', 'carrot', 'g'], ...env,
      cam: { pos: [.4, 2.4, 6.2], look: [.8, 1.1, 0], fov: 50, to: { pos: [.6, 2.4, 6.2], look: [1.2, 1.1, 0], fov: 50 } },
      update: (w, p, t) => { w.carrot.position.set(-1, 0, -.4); w.bite.visible = true; const f = Math.min(1, Math.max(0, (p - .1) * 1.4)); const x = .3 + f * 2.4, y = Math.sin(f * Math.PI) * 1.9; bun(w, x, y, .9 - f * 1.1, Math.PI / 2, t, false, .2); ctAt(w, 1.5, 0, -.4, Math.PI + .4, .36); w.c.head.rotation.z = -.3 - f * .6; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.4 : 1.6); gy(w, -1.7, 0, 1, 0, t); },
    },
    {
      say: 'Best tiny bunny name: Clover, Nibbles, or Cotton Ball? Comment below.',
      quiz: { q: 'Best name for a tiny bunny?', options: ['Clover', 'Nibbles', 'Cotton Ball'], answer: 'Fun fact: rabbits are not rodents. They have an extra pair of tiny front teeth.' },
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.25, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.25, .5] } },
      update: (w, p, t) => { hide(w, 'carrot'); w.cr.visible = false; bun(w, .6, 0, .8, -.4, t, true); gy(w, -.7, 0, .5, -.2, t); },
    },
  ],
};
