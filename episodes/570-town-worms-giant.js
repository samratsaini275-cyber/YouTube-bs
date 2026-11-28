// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a giant pink worm arching out of the garden next to Gary.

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


const N = 16;
function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.soil = cyl(3.6, 3.6, .03, mat('#6E4B2A', { rough: 1 }), [0, .015, -.4], k.scene, 32); w.soil.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.flowers = group(); const fc = ['#E74C3C', '#F1C40F', '#AF7AC5', '#E74C3C']; for (let i = 0; i < 4; i++) { const f = group([-2.4 + i * 1.6, 0, 1.6 - (i % 2) * .5], w.flowers); cyl(.03, .03, .7, mat('#27AE60'), [0, .35, 0], f, 6); ball(.15, mat(fc[i]), [0, .72, 0], f); }
  w.worm = group(); const pk = mat('#F1948A', { rough: .6 }), bd = mat('#E6786C', { rough: .6 });
  w.segs = []; for (let i = 0; i < N; i++) w.segs.push(ball(.42, i % 5 === 3 ? bd : pk, [0, 0, 0], w.worm));
  w.face = group([0, 0, 0], w.worm); for (const z of [-.18, .18]) { ball(.12, mat('#FFFFFF'), [.3, .12, z], w.face); ball(.06, mat('#111111'), [.39, .12, z], w.face); } w.smile = box(.05, .05, .22, mat('#7B241C'), [.38, -.12, 0], w.face);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
// The worm is an arch of balls from x0 (tail, in the ground) up and over; rise 0..1 pulls it out of the ground; the head is the last ball.
const arc = (w, x0, z, R, H, th) => [x0 + R - R * Math.cos(th), H * Math.sin(th), z];
const wormPose = (w, x0, z, R, H, rise, t, wig = 0) => { w.worm.visible = true; const top = Math.PI * (.35 + .65 * rise); w.segs.forEach((b, i) => { const th = top * i / (N - 1); const [x, y] = arc(w, x0, z, R, H, th); b.position.set(x, y + wig * .25 * Math.sin(t * 14 + i), z + wig * .2 * Math.sin(t * 9 + i * .7)); }); const hd = w.segs[N - 1].position; w.face.position.copy(hd); w.face.rotation.set(0, -.6, 0); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '570',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'GIANT WORMS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'WORMS ARE GIANT'],
  title: 'In this town, worms are giant (Gary the ant and the cat)',
  description: 'A giant worm popped up in Gary\'s garden. Gary used it as a slide. Then the cat wanted a turn. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'worm', 'giant', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: giant worms are made up. Quiz fact: the earthworm has neither lungs nor gills; it breathes through its skin (Britannica Students, "Comparative anatomy").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, worms are giant.',
      show: ['floor', 'soil', 'trees', 'fence', 'flowers', 'g'], ...env,
      cam: { pos: [0, 5, 9.8], look: [0, 3.5, 0], fov: 50, to: { pos: [0, 5, 9.3], look: [0, 3.5, 0], fov: 48 } },
      update: (w, p, t) => { w.cr.visible = false; wormPose(w, -2, -.6, 1.9, 3.2, .62, t); gy(w, .3, 0, 1.8, 2.6, t); w.g.rotation.z = .1 * Math.sin(t * 20); },
    },
    {
      say: 'One popped up in Gary\'s garden.',
      show: ['floor', 'soil', 'trees', 'fence', 'flowers', 'g'], ...env,
      cam: { pos: [0, 3.8, 9.5], look: [0, 2.4, 0], fov: 50, to: { pos: [0, 3.8, 9], look: [0, 2.4, 0], fov: 48 } },
      update: (w, p, t) => { w.cr.visible = false; wormPose(w, -2, -.6, 1.9, 3.2, Math.min(.62, p * 1.2), t); gy(w, .9, 0, 1.6, Math.PI + .3, t); },
    },
    {
      say: 'Gary used it as a slide.',
      show: ['floor', 'soil', 'trees', 'fence', 'flowers', 'g'], ...env,
      cam: { pos: [1, 3.8, 9.5], look: [0, 2.2, 0], fov: 50, to: { pos: [1, 3.8, 9], look: [0, 2.2, 0], fov: 48 } },
      update: (w, p, t) => { w.cr.visible = false; wormPose(w, -2, -.6, 1.9, 3.2, .62, t); w.smile.scale.set(1, 1, 1.4); const th = Math.PI * (.62 - p * .6); const [x, y] = arc(w, -2, -.6, 1.9, 3.2, th); gy(w, x, y + .4, -.2, 0, t); w.g.rotation.z = -.5 * Math.cos(th); },
    },
    {
      say: 'Then the cat wanted a turn.',
      show: ['floor', 'soil', 'trees', 'fence', 'flowers', 'g'], ...env,
      cam: { pos: [1, 3.8, 9.5], look: [0, 2.2, 0], fov: 50, to: { pos: [1, 3.8, 9], look: [0, 2.2, 0], fov: 48 } },
      update: (w, p, t) => { wormPose(w, -2, -.6, 1.9, 3.2, .62, t); w.smile.scale.set(1, 1, .6); const th = Math.PI * (.6 - p * .25); const [x, y] = arc(w, -2, -.6, 1.9, 3.2, th); ctAt(w, x + .3, y - .05, -.6, 0, .3); w.cr.rotation.z = -.6 * Math.cos(th); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.2 : .9); gy(w, 1.2, 0, 1.4, Math.PI - .3, t); },
    },
    {
      say: 'The worm wiggled. They both went flying.',
      show: ['floor', 'soil', 'trees', 'fence', 'flowers', 'g'], ...env,
      cam: { pos: [1, 3.8, 10], look: [0, 2.4, 0], fov: 52, to: { pos: [1, 3.8, 10.4], look: [0, 2.6, 0], fov: 52 } },
      update: (w, p, t) => { const wig = p < .45 ? 1 : 0; wormPose(w, -2, -.6, 1.9, 3.2, .62, t, wig); const f = Math.max(0, (p - .3) * 1.6); const [x, y] = arc(w, -2, -.6, 1.9, 3.2, Math.PI * .5); ctAt(w, x + .3 + f * 1.8, y - .05 + Math.sin(Math.min(1, f) * Math.PI) * 1.6 - f * .4, -.6 + f * .8, 0, .3); w.cr.rotation.z = f * 6; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.2 : 1.6); gy(w, 1.8 - f * 3.4, Math.sin(Math.min(1, f) * Math.PI) * 2.2, 1.4, Math.PI - .3, t); w.g.rotation.z = -f * 7; },
    },
    {
      say: 'Best playground ride: a slide, a swing, or a giant worm? Comment below.',
      quiz: { q: 'Best playground ride?', options: ['A slide', 'A swing', 'A giant worm'], answer: 'Fun fact: earthworms have no lungs. They breathe through their skin.' },
      show: ['floor', 'soil', 'trees', 'fence', 'flowers', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [2, 5, 9.8], look: [0, 3.4, 0], fov: 50, to: { pos: [-2, 5, 9.8], look: [0, 3.4, 0] } },
      update: (w, p, t) => { w.cr.visible = false; wormPose(w, -2, -.6, 1.9, 3.2, .62, t); gy(w, .3, 0, 1.8, 2.6, t); },
    },
  ],
};
