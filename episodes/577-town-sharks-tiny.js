// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a tiny shark circling in a puddle next to Gary.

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

function shark(k, parent) {
  const { mat, ball, cone, box, group } = k;
  const g = mat('#7F95A8', { rough: .5 }), w = mat('#F2F2F2');
  const s = { root: group([0, 0, 0], parent) };
  const b = ball(1, g, [0, 0, 0], s.root); b.scale.set(2, .7, .7);
  const bl = ball(.9, w, [.1, -.2, 0], s.root); bl.scale.set(1.8, .5, .62);
  const df = cone(.45, 1, g, [.1, .9, 0], s.root, 4); df.scale.z = .25; df.rotation.z = -.3;
  s.tail = group([-1.9, 0, 0], s.root); const t1 = cone(.35, 1, g, [-.4, .45, 0], s.tail, 4); t1.scale.z = .25; t1.rotation.z = 1; const t2 = cone(.3, .8, g, [-.35, -.35, 0], s.tail, 4); t2.scale.z = .25; t2.rotation.z = 2.2;
  for (const z of [-1, 1]) { const pf = cone(.3, .9, g, [.4, -.4, z * .55], s.root, 4); pf.scale.z = .2; pf.rotation.set(z * .9, 0, 2); ball(.08, mat('#111111'), [1.5, .15, z * .4], s.root); }
  s.mouth = box(.6, .05, .5, mat('#5A2A3A'), [1.45, -.25, 0], s.root);
  for (let i = 0; i < 5; i++) box(.06, .1, .05, w, [1.25 + i * .07, -.2, (i - 2) * .1], s.root);
  return s;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.puddle = cyl(1.1, 1.1, .02, mat('#5DADE2', { rough: .1, glow: .1 }), [0, .025, 0], k.scene, 32); w.puddle.scale.z = .7; w.puddle.castShadow = false;
  w.leaf = group(); const lf = cyl(.32, .32, .02, mat('#27AE60'), [0, 0, 0], w.leaf, 16); lf.scale.z = .6; const st = box(.3, .02, .03, mat('#1E8449'), [.4, 0, 0], w.leaf);
  w.sh = shark(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const SS = .22;
// The shark circles in the puddle (its lower half is hidden under the ground/puddle surface).
const circle = (w, t, r = .55, y = 0) => { const a = t * 1.6; w.sh.root.visible = true; w.sh.root.scale.setScalar(SS); w.sh.root.position.set(Math.cos(a) * r, y, Math.sin(a) * r * .6); w.sh.root.rotation.set(0, -a - Math.PI / 2, 0); w.sh.tail.rotation.y = .4 * Math.sin(t * 8); w.sh.mouth.scale.set(1, 1, 1); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '577',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY SHARKS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'SHARKS ARE TINY'],
  title: 'In this town, sharks are tiny (Gary the ant and the cat)',
  description: 'A tiny shark lived in a puddle. It tried to look scary for Gary. Then the cat looked in. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'shark', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: puddle-sized sharks are made up. Quiz fact: sharks have a skeleton made of cartilage instead of bone (Britannica Kids, "Shark"; Encyclopaedia Britannica, "Chondrichthyan").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, sharks are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'puddle', 'g'], ...env,
      cam: { pos: [0, 3.2, 5.4], look: [0, 1.35, .2], fov: 44, to: { pos: [0, 3.2, 5], look: [0, 1.35, .2], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.cr.visible = false; w.puddle.position.set(.3, .025, 0); circle(w, t); w.sh.root.position.x += .3; w.sh.root.position.y = .05; gy(w, -1.1, 0, .3, -.4, t); },
    },
    {
      say: 'One lived in a puddle.',
      show: ['floor', 'path', 'trees', 'fence', 'puddle'], ...env,
      cam: { pos: [0, 2.4, 3.2], look: [0, .2, 0], fov: 44, to: { pos: [0, 2.4, 2.9], look: [0, .2, 0], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.cr.visible = false; w.g.visible = false; w.puddle.position.set(0, .025, 0); circle(w, t); },
    },
    {
      say: 'It tried to look scary for Gary.',
      show: ['floor', 'path', 'trees', 'fence', 'puddle', 'g'], ...env,
      cam: { pos: [.4, 1.6, 3.2], look: [0, .4, .2], fov: 44, to: { pos: [.4, 1.6, 2.9], look: [0, .4, .2], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.cr.visible = false; w.puddle.position.set(.3, .025, 0); w.sh.root.visible = true; w.sh.root.scale.setScalar(SS); w.sh.root.position.set(.1, .12, .1); w.sh.root.rotation.set(0, Math.PI - .4, .5); w.sh.mouth.scale.set(1, 3 + Math.sin(t * 8), 1); w.sh.tail.rotation.y = .5 * Math.sin(t * 10); gy(w, -.9, 0, .5, -.2, t); },
    },
    {
      say: 'Then the cat looked in.',
      show: ['floor', 'path', 'trees', 'fence', 'puddle', 'g'], ...env,
      cam: { pos: [-.2, 2.8, 6], look: [.3, 1, 0], fov: 48, to: { pos: [-.2, 2.8, 5.6], look: [.3, 1, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'leaf'); w.puddle.position.set(.3, .025, 0); circle(w, t, .4); w.sh.root.position.x += .3; ctAt(w, 1.6, 0, -.5, Math.PI + .3, .36); w.c.head.rotation.z = -.4 * Math.min(1, p * 2); gy(w, -1.2, 0, .8, 0, t); },
    },
    {
      say: 'The shark hid under a leaf.',
      show: ['floor', 'path', 'trees', 'fence', 'puddle', 'g', 'leaf'], ...env,
      cam: { pos: [-.1, 2.8, 5.6], look: [.3, .9, 0], fov: 46, to: { pos: [-.1, 2.8, 5.2], look: [.3, .9, 0], fov: 44 } },
      update: (w, p, t) => { w.puddle.position.set(.3, .025, 0); const f = Math.min(1, p * 2); w.sh.root.visible = f < .7; w.sh.root.scale.setScalar(SS); w.sh.root.position.set(.3 + .5 * (1 - f), .02, .1); w.sh.root.rotation.set(0, 0, 0); w.leaf.position.set(.3, .06 + .02 * Math.sin(t * 6) * (f >= 1 ? 1 : 0), .1); w.leaf.rotation.y = .4; ctAt(w, 1.6, 0, -.5, Math.PI + .3, .36); w.c.head.rotation.z = -.4; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.2 : .9); gy(w, -1.1, 0, .8, 0, t); },
    },
    {
      say: 'Best home for a tiny shark: a puddle, a bathtub, or a fishbowl? Comment below.',
      quiz: { q: 'Best home for a tiny shark?', options: ['A puddle', 'A bathtub', 'A fishbowl'], answer: 'Fun fact: sharks have no bones. Their skeletons are made of cartilage.' },
      show: ['floor', 'path', 'trees', 'fence', 'puddle', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 3.2, 5.4], look: [0, 1.35, .2], fov: 44, to: { pos: [-1.2, 3.2, 5.4], look: [0, 1.35, .2] } },
      update: (w, p, t) => { hide(w, 'leaf'); w.cr.visible = false; w.puddle.position.set(.3, .025, 0); circle(w, t); w.sh.root.position.x += .3; w.sh.root.position.y = .05; gy(w, -1.1, 0, .3, -.4, t); },
    },
  ],
};
