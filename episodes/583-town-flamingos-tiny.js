// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows an ant-sized pink flamingo standing on one leg next to Gary.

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

function flamingo(k, parent) {
  const { mat, ball, cyl, cone, group } = k;
  const pink = mat('#F28AB0', { rough: .6 }), leg = mat('#E86A90');
  const f = { root: group([0, 0, 0], parent) };
  f.body = group([0, 5, 0], f.root);
  const b = ball(1, pink, [0, 0, 0], f.body); b.scale.set(1.4, .9, .9); const tail = ball(.5, mat('#E06A90'), [-1.3, .2, 0], f.body); tail.scale.set(1.2, .5, .6);
  f.neck = []; for (let i = 0; i < 6; i++) { const n = ball(.22, pink, [0, 0, 0], f.body); f.neck.push(n); }
  f.head = group([0, 0, 0], f.body); ball(.35, pink, [0, 0, 0], f.head); const bk = cone(.16, .6, mat('#1E1E22'), [.45, -.15, 0], f.head, 8); bk.rotation.z = -Math.PI / 2 - .6; const bkw = cone(.17, .25, mat('#FFFFFF'), [.25, -.05, 0], f.head, 8); bkw.rotation.z = -Math.PI / 2 - .6;
  for (const z of [-1, 1]) { ball(.07, mat('#F2C94C'), [.15, .12, z * .25], f.head); ball(.035, mat('#111111'), [.18, .12, z * .3], f.head); }
  f.wings = [-1, 1].map(z => { const w = group([0, .2, z * .8], f.body); const m = ball(.6, mat('#E86A90'), [-.2, 0, 0], w); m.scale.set(1.3, .5, .25); w.userData.z = z; return w; });
  f.legA = group([0, 4.2, .2], f.root); cyl(.07, .07, 4.2, leg, [0, -2.1, 0], f.legA, 6); const fa = ball(.3, leg, [.25, -4.2, 0], f.legA); fa.scale.set(1.6, .3, 1);
  f.legB = group([0, 4.2, -.2], f.root); const thigh = cyl(.07, .07, 2, leg, [0, -1, 0], f.legB, 6); const shin = cyl(.07, .07, 2, leg, [-.8, -1.4, 0], f.legB, 6); shin.rotation.z = 1.2;
  return f;
}
const neckPose = (f, bend = 0) => { const pts = []; for (let i = 0; i < 6; i++) { const q = i / 5; pts.push([.9 + Math.sin(q * Math.PI) * .6 * (1 - bend) + q * .6, .4 + q * 2.4 * (1 - bend * .9) - bend * q * 1.5, 0]); } f.neck.forEach((n, i) => n.position.set(...pts[i])); const e = pts[5]; f.head.position.set(e[0] + .2, e[1] + .25, 0); };

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.fl = flamingo(k, k.scene); neckPose(w.fl, 0);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const FS = .14;
const fla = (w, x, z, ry, t, s = FS) => { const f = w.fl; f.root.visible = true; f.root.position.set(x, 0, z); f.root.rotation.set(0, ry, 0); f.root.scale.setScalar(s); f.root.rotation.z = .03 * Math.sin(t * 1.5); };
// Gary lifts legs on one side and wobbles.
const garyOneSide = (w, t, a) => { w.g.userData.legs.forEach((l, i) => { l.rotation.x = (i % 2 === 0) ? -a : 0; }); w.g.rotation.x = .12 * Math.sin(t * 7); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '583',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY FLAMINGOS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'FLAMINGOS ARE TINY'],
  title: 'In this town, flamingos are tiny (Gary the ant and the cat)',
  description: 'A tiny flamingo stood on one leg. Gary tried it too, with six legs. Then the cat tried it. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'flamingo', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: ant-sized flamingos are made up. Quiz fact: flamingos eat with their heads upside down and often rest standing for long periods on one leg (Encyclopaedia Britannica, "Why Do Flamingos Stand on One Leg?").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, flamingos are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.32, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.32, .5], fov: 42 } },
      update: (w, p, t) => { w.cr.visible = false; fla(w, .7, .8, -.9, t); gy(w, -.7, 0, .5, -.2, t); },
    },
    {
      say: 'One stood on one leg all day.',
      show: ['floor', 'path', 'trees', 'fence'], sky: '#F5B041', lightAt: [3, 8, 8], lightDist: 30,
      cam: { pos: [0, 1, 2.6], look: [0, .5, 0], fov: 42, to: { pos: [0, 1, 2.3], look: [0, .5, 0], fov: 40 } },
      update: (w, p, t) => { w.g.visible = false; w.cr.visible = false; fla(w, 0, 0, -1.2, t); },
    },
    {
      say: 'Gary tried it too. With six legs.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 1.8, 4.2], look: [0, .7, .4], fov: 44, to: { pos: [0, 1.8, 3.8], look: [0, .7, .4], fov: 42 } },
      update: (w, p, t) => { w.cr.visible = false; fla(w, .85, .9, -1.4, t); gy(w, -.6, 0, .4, 0, t); garyOneSide(w, t, Math.min(1, p * 2) * .9); w.g.rotation.z = .25 * Math.sin(t * 5) * Math.min(1, p * 2); },
    },
    {
      say: 'Then the cat tried it.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 2.4, 6.4], look: [0, 1, 0], fov: 50, to: { pos: [0, 2.4, 6], look: [0, 1, 0], fov: 48 } },
      update: (w, p, t) => { fla(w, -.3, 1.1, -1, t); gy(w, -1.3, 0, .3, 0, t); ctAt(w, .8, 0, -.5, Math.PI + .5, .36); const f = Math.min(1, p * 1.6); w.cr.rotation.z = f * .5 + .1 * Math.sin(t * 8) * f; w.c.paw.position.set(.8, .5 + f * .8, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.2 : .9); },
    },
    {
      say: 'The cat fell over. The flamingo did not.',
      show: ['floor', 'path', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 2.4, 6.4], look: [0, 1, 0], fov: 50, to: { pos: [0, 2.2, 5.8], look: [0, .8, 0], fov: 48 } },
      update: (w, p, t) => { fla(w, -.3, 1.1, -1, t); gy(w, -1.3, 0, .3, 0, t); ctAt(w, .8, 0, -.5, Math.PI + .5, .36); const f = Math.min(1, p * 2.2); w.cr.rotation.z = .5 + f * 1.1; w.cr.position.y = f * .3; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.4 : 1.6); w.c.paw.position.set(.8, 1.4, .9); },
    },
    {
      say: 'Hardest trick: one leg, a cartwheel, or a handstand? Comment below.',
      quiz: { q: 'What is the hardest trick?', options: ['One leg', 'A cartwheel', 'A handstand'], answer: 'Fun fact: flamingos eat with their heads upside down.' },
      show: ['floor', 'path', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.32, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.32, .5] } },
      update: (w, p, t) => { w.cr.visible = false; fla(w, .7, .8, -.9, t); gy(w, -.7, 0, .5, -.2, t); },
    },
  ],
};
