// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows the orange cat towering over the fence with tiny Gary in front.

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


function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.hall = group(); box(4, 2.2, 2.4, mat('#F5CBA7'), [0, 1.1, 0], w.hall); box(4.3, .3, 2.7, mat('#A04000'), [0, 2.35, 0], w.hall); box(.8, 1.2, .05, mat('#6E2C00'), [0, .6, 1.22], w.hall); for (const x of [-1.3, 1.3]) box(.7, .6, .05, mat('#AED6F1', { glow: .2 }), [x, 1.3, 1.22], w.hall); const sg = box(1.6, .35, .05, mat('#FDFEFE'), [0, 1.85, 1.22], w.hall);
  w.dust = group(); for (let i = 0; i < 10; i++) { const d = ball(.12, mat('#FDFEFE', { glow: .3 }), [0, 0, 0], w.dust); d.userData.a = i / 10 * Math.PI * 2; }
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const sleepy = (w, t) => { w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .25 : .2); w.c.body.scale.set(1.4, .95 + .04 * Math.sin(t * 2), 1); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '569',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'GIANT CATS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'CATS ARE GIANT'],
  title: 'In this town, cats are giant (Gary the ant and the cat)',
  description: 'The cat napped on the town hall. Gary climbed it like a mountain. Then the cat sneezed. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'cat', 'giant', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: giant cats are made up. Quiz fact: cats, like dogs, walk on their toes with the heel raised off the ground (digitigrade locomotion) (Encyclopaedia Britannica, "Digitigrade quadrupedalism").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, cats are giant.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 5.6, 11], look: [0, 4.4, 0], fov: 52, to: { pos: [0, 5.6, 10.5], look: [0, 4.4, 0], fov: 50 } },
      update: (w, p, t) => { hide(w, 'hall', 'dust'); ctAt(w, .6, 0, -1.6, -Math.PI / 2 + .3, 1.4); w.c.head.rotation.z = -.35; gy(w, -.4, 0, 1.2, .4, t); },
    },
    {
      say: 'One napped on the town hall.',
      show: ['floor', 'path', 'trees', 'fence', 'hall'], ...env,
      cam: { pos: [1.2, 4.6, 11], look: [0, 3.2, 0], fov: 52, to: { pos: [1.2, 4.6, 10.4], look: [0, 3.2, 0], fov: 50 } },
      update: (w, p, t) => { hide(w, 'dust'); w.g.visible = false; w.hall.position.set(0, 0, -.6); ctAt(w, .5, 2.1, -.6, 0, 1); sleepy(w, t); w.c.head.rotation.z = .25; },
    },
    {
      say: 'Gary climbed it like a mountain.',
      show: ['floor', 'path', 'trees', 'fence', 'hall', 'g'], ...env,
      cam: { pos: [2.6, 5.6, 7], look: [.6, 4.6, -.6], fov: 50, to: { pos: [2.4, 5.6, 6.6], look: [.6, 4.8, -.6], fov: 48 } },
      update: (w, p, t) => { hide(w, 'dust'); w.hall.position.set(0, 0, -.6); ctAt(w, .9, 2.1, -.6, 0, 1); sleepy(w, t); w.c.head.rotation.z = .25; const f = Math.min(1, p * 1.2); gy(w, -.6 + f * 1.4, 4.1 + f * 1.2, .2, 0, t, true); w.g.rotation.z = .5 * (1 - f); },
    },
    {
      say: 'Then the cat sneezed.',
      show: ['floor', 'path', 'trees', 'fence', 'hall', 'g', 'dust'], ...env,
      cam: { pos: [2, 5, 9], look: [.8, 4.2, -.6], fov: 50, to: { pos: [2, 5, 8.6], look: [.8, 4.2, -.6], fov: 48 } },
      update: (w, p, t) => { w.hall.position.set(0, 0, -.6); ctAt(w, .9, 2.1, -.6, 0, 1); const sn = p > .35; w.c.eyes.forEach((e, i) => e.scale.y = sn ? (i % 2 ? .2 : .15) : (i % 2 ? .8 : .6)); w.c.head.rotation.z = sn ? -.3 : .35; const f = Math.max(0, (p - .35) * 1.6); gy(w, .8 + f * 2, 5.3 + f * 1.8, .2, 0, t); w.g.rotation.z = f * 8; w.dust.visible = sn; w.dust.position.set(2.4, 4.1, -.6); w.dust.children.forEach(d => { const q = Math.min(1, f * 1.5); d.position.set(Math.abs(Math.cos(d.userData.a)) * q * 1.6, Math.sin(d.userData.a) * q * .8, Math.sin(d.userData.a * 2) * q * .6); }); },
    },
    {
      say: 'And Gary flew all the way home.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#AED6F1', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [0, 2.2, 6], look: [0, 1.2, 0], fov: 50, to: { pos: [0, 2.2, 5.6], look: [0, 1, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'hall', 'dust'); w.cr.visible = false; const f = Math.min(1, p * 1.5); gy(w, -2 + f * 2, 4 - f * 4, .6, 0, t); w.g.rotation.z = (1 - f) * 10; },
    },
    {
      say: 'Best giant cat bed: a treehouse, a swimming pool, or a whole field? Comment below.',
      quiz: { q: 'Best bed for a giant cat?', options: ['A treehouse', 'A swimming pool', 'A whole field'], answer: 'Fun fact: cats walk on their toes, with their heels off the ground.' },
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [2, 5.6, 11], look: [0, 4.4, 0], fov: 52, to: { pos: [-2, 5.6, 11], look: [0, 4.4, 0] } },
      update: (w, p, t) => { hide(w, 'hall', 'dust'); ctAt(w, .6, 0, -1.6, -Math.PI / 2 + .3, 1.4); w.c.head.rotation.z = -.35; gy(w, -.4, 0, 1.2, .4, t); },
    },
  ],
};
