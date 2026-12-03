// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a hovering blue dragonfly.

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

// A blue cartoon dragonfly facing +x: long thin body, big green eyes, four see-through wings.
function dragonfly(k, parent) {
  const { mat, ball, cyl, box, group } = k;
  const bl = mat('#2E86C1', { rough: .4 }), gr = mat('#58D68D', { rough: .3 });
  const d = { root: group([0, 0, 0], parent) };
  d.body = group([0, 0, 0], d.root);
  const th = ball(.28, bl, [0, 0, 0], d.body); th.scale.set(1.3, 1, 1);
  const tl = cyl(.08, .05, 2.2, bl, [-1.3, 0, 0], d.body, 8); tl.rotation.z = Math.PI / 2;
  d.head = group([.4, .05, 0], d.body); for (const z of [-.15, .15]) { ball(.2, gr, [.05, .05, z], d.head); ball(.07, mat('#111111'), [.2, .1, z * 1.3], d.head); }
  d.smile = box(.04, .03, .12, mat('#1B4F72'), [.2, -.12, 0], d.head);
  d.wings = []; for (const x of [.1, -.25]) for (const z of [-1, 1]) { const g = group([x, .15, z * .1], d.body); const wg = box(.35, .02, 1.3, mat('#D6EAF8', { opacity: .55 }), [0, 0, z * .65], g); wg.castShadow = false; g.userData.z = z; d.wings.push(g); }
  return d;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.grass = group(); for (let i = 0; i < 40; i++) cone(.05, .6 + (i % 3) * .2, mat(i % 2 ? '#58D68D' : '#27AE60'), [-5 + (i % 20) * .5, .3, -1.6 - Math.floor(i / 20) * .5], w.grass, 4);
  w.bugs = group(); for (let i = 0; i < 5; i++) { const b = ball(.05, mat('#424949'), [0, 0, 0], w.bugs); b.userData.i = i; }
  w.zoom = group(); for (let i = 0; i < 4; i++) { const l = box(.6, .02, .02, mat('#FDFEFE', { glow: .6 }), [0, 0, 0], w.zoom); l.userData.i = i; l.castShadow = false; }
  w.school = group(); box(2.2, 1.6, 1.4, mat('#F5B041'), [0, .8, 0], w.school); const rf = cone(1.5, .8, mat('#A04000'), [0, 2, 0], w.school, 4); rf.rotation.y = Math.PI / 4; box(.5, .8, .05, mat('#6E2C00'), [0, .4, .72], w.school);
  w.df = dragonfly(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const DS = .55;
const dfy = (w, x, y, z, ry, t, s = DS) => { const d = w.df; d.root.visible = true; d.root.position.set(x, y + .05 * Math.sin(t * 5), z); d.root.rotation.set(0, ry, 0); d.root.scale.setScalar(s); d.wings.forEach((g, i) => g.rotation.x = g.userData.z * .5 * Math.sin(t * 50 + i)); };
const zoom = (w, x, y, z, t) => { w.zoom.visible = true; w.zoom.children.forEach(l => { const f = (t * 3 + l.userData.i / 4) % 1; l.position.set(x - .6 - f * 1.2, y + (l.userData.i - 1.5) * .15, z); l.scale.x = 1 - f; }); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '588',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET DRAGONFLY',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET DRAGONFLY.'],
  title: 'Gary the ant got a pet dragonfly',
  description: 'Walks are too slow, so it zooms. It catches every mosquito. It flies Gary to school. And the cat never lands a swat. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'dragonfly', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: dragonflies are extremely strong and agile fliers, among the fastest insects known, and voracious predators of flying insects such as mosquitoes and flies (Encyclopaedia Britannica, "Dragonfly").',
  ],
  setup,
  scenes: [
    {
      say: 'Look! Gary got a pet dragonfly.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'bugs', 'zoom', 'school'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); dfy(w, .7, .9, .6, Math.PI + .6, t); },
    },
    {
      say: 'Walks? Too slow. It zooms.',
      show: ['floor', 'path', 'grass', 'g', 'zoom'], ...env,
      cam: { pos: [0, 2.2, 5.6], look: [0, 1, .5], fov: 46, to: { pos: [0, 2.2, 5.2], look: [0, 1, .5], fov: 44 } },
      update: (w, p, t) => { hide(w, 'bugs', 'school'); w.cr.visible = false; gy(w, -1.3, 0, .6, 0, t, true); const x = -.6 + (p * 2.6 % 1.3) * 2; dfy(w, x, .8, .6, 0, t); zoom(w, x, .8, .6, t); },
    },
    {
      say: 'Mosquitoes? It caught every one.',
      show: ['floor', 'path', 'grass', 'g', 'bugs'], ...env,
      cam: { pos: [0, 2.4, 5.4], look: [0, 1.4, 0], fov: 46, to: { pos: [0, 2.4, 5], look: [0, 1.4, 0], fov: 44 } },
      update: (w, p, t) => { hide(w, 'zoom', 'school'); w.cr.visible = false; gy(w, -1.2, 0, .8, .4, t); w.bugs.children.forEach(b => { const i = b.userData.i; b.visible = p < (i + 1) / 6; b.position.set(-.4 + i * .3 + .1 * Math.sin(t * 9 + i), 1.4 + .3 * Math.sin(t * 7 + i * 2), .2); }); const k = Math.min(4, Math.floor(p * 6)); const tb = w.bugs.children[k]; dfy(w, tb.position.x + .3 * Math.cos(t * 6), tb.position.y, .3, Math.PI + .3 * Math.sin(t * 6), t); },
    },
    {
      say: 'It even flew Gary to school.',
      show: ['floor', 'path', 'grass', 'g', 'school', 'zoom'], sky: '#AED6F1', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [0, 2.6, 6.6], look: [.4, 1.6, 0], fov: 48, to: { pos: [.4, 2.6, 6.4], look: [.8, 1.6, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'bugs'); w.cr.visible = false; w.school.position.set(2.4, 0, -1.4); const x = -1.6 + p * 3; dfy(w, x, 2 - p * .6, .2, 0, t, .7); w.df.root.updateWorldMatrix(true, true); const T = w.k.THREE; const top = w.df.body.localToWorld(new T.Vector3(-.1, .35, 0)); gy(w, top.x - .3, top.y, top.z, 0, t); w.g.scale.setScalar(.9); zoom(w, x, 2 - p * .6, .2, t); },
    },
    {
      say: 'Then the cat tried to swat it. Missed. Five times.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [.2, 2.4, 6.2], look: [.2, 1.3, 0], fov: 50, to: { pos: [.2, 2.4, 5.8], look: [.2, 1.3, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'bugs', 'zoom', 'school'); ctAt(w, -.4, 0, -.5, .2, .45); const sw = Math.sin(t * 9); w.c.paw.position.set(1 + .4 * Math.max(0, sw), .5 + .9 * Math.max(0, sw), .9); dfy(w, .8 + .5 * Math.sin(t * 4.5), 1.5 + .4 * Math.cos(t * 5), .5, Math.PI + .5 * Math.sin(t * 3), t, .45); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.8 : 1.2); w.c.head.rotation.z = .2 * Math.sin(t * 4.5); gy(w, 1.8, 0, 1, Math.PI - .4, t); },
    },
    {
      say: 'Best dragonfly name: Zippy, Rocket, or Sparkle? Comment below.',
      quiz: { q: 'Best name for a pet dragonfly?', options: ['Zippy', 'Rocket', 'Sparkle'], answer: 'Fun fact: dragonflies are some of the fastest insects, and they catch mosquitoes in the air.' },
      show: ['floor', 'path', 'grass', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'bugs', 'zoom', 'school'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); dfy(w, .7, .9, .6, Math.PI + .6, t); },
    },
  ],
};
