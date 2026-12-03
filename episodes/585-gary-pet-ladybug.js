// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a red ladybug the size of a dog to him.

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

function bug(k, parent) {
  const { mat, ball, cyl, box, group } = k;
  const b = { root: group([0, 0, 0], parent) };
  const black = mat('#141414', { rough: .4 });
  b.body = ball(1, black, [0, 1, 0], b.root); b.body.scale.set(1.2, .45, .95);
  b.wings = [-1, 1].map(z => { const g = group([-.1, 1.15, z * .02], b.root); const sh = k.mesh(new k.THREE.SphereGeometry(1.05, 24, 14, 0, Math.PI, 0, Math.PI / 2), mat('#E0281E', { rough: .3 }), [0, 0, 0], g); sh.rotation.x = z > 0 ? 0 : Math.PI; sh.scale.set(1.2, .7, 1); sh.rotation.order = 'XYZ'; sh.rotation.set(-Math.PI / 2 * (z > 0 ? 0 : 0), 0, 0); for (let i = 0; i < 3; i++) { const sp = ball(.2, black, [-.6 + i * .5, .55 - (i % 2) * .12, z * .45], g); sp.scale.set(1, .4, 1); } g.userData.z = z; return g; });
  // keep shells as two halves of a dome split along x
  b.wings.forEach(g => { const sh = g.children[0]; sh.geometry = new k.THREE.SphereGeometry(1.05, 24, 14, g.userData.z > 0 ? 0 : Math.PI, Math.PI, 0, Math.PI / 2); sh.rotation.set(0, 0, 0); });
  b.head = group([1.25, .95, 0], b.root); ball(.45, black, [0, 0, 0], b.head);
  for (const z of [-1, 1]) { ball(.13, mat('#FFFFFF'), [.3, .12, z * .2], b.head); ball(.065, mat('#111111'), [.4, .13, z * .2], b.head); const an = cyl(.025, .025, .7, black, [.15, .45, z * .15], b.head, 6); an.rotation.set(z * .4, 0, -.5); }
  b.legs = []; for (const z of [-1, 1]) for (let i = 0; i < 3; i++) { const l = cyl(.05, .04, .9, black, [-.5 + i * .5, .45, z * .7], b.root, 6); l.rotation.x = z * .6; l.userData.z = z; b.legs.push(l); }
  b.flaps = [-1, 1].map(z => { const fw = box(1.6, .02, .8, mat('#CFE8F5', { opacity: .6 }), [-.3, 1.5, z * .9], b.root); fw.visible = false; return fw; });
  return b;
}
const walk = (b, t) => b.legs.forEach((l, i) => l.rotation.z = .3 * Math.sin(t * 12 + i));
const fly = (b, t, on) => { b.wings.forEach(g => g.rotation.x = on ? g.userData.z * -.9 : 0); b.flaps.forEach((f, i) => { f.visible = on; f.rotation.x = on ? (i ? 1 : -1) * (.3 + .5 * Math.sin(t * 40)) : 0; }); };

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.grass = group(); for (let i = 0; i < 40; i++) { const g = cone(.05, .6 + (i % 3) * .2, mat(i % 2 ? '#58D68D' : '#27AE60'), [-5 + (i % 20) * .5, .3, -1.6 - Math.floor(i / 20) * .5], w.grass, 4); }
  w.leash = cyl(.015, .015, 1, mat('#27AE60'), [0, 0, 0], k.scene, 6); w.leash.castShadow = false;
  w.drop = ball(.55, mat('#AED6F1', { rough: .1, glow: .2, opacity: .45 }), [0, 0, 0], k.scene); w.drop.castShadow = false; w.drop.scale.set(1, 1.1, 1);
  w.lb = bug(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const LB = .45;
const lady = (w, x, y, z, ry, t, fly = false, s = LB) => { const b = w.lb; b.root.visible = true; b.root.position.set(x, y, z); b.root.rotation.set(0, ry, 0); b.root.scale.setScalar(s); b.flaps.forEach(f => { f.visible = fly; f.rotation.x = fly ? .4 * Math.sin(t * 40) : 0; }); b.wings.forEach(g => g.rotation.x = fly ? g.userData.z * -.6 : 0); b.legs.forEach((l, i) => l.rotation.z = fly ? 0 : .3 * Math.sin(t * 16 + i)); };
const leash = (w) => { const T = w.k.THREE; w.g.updateWorldMatrix(true, true); w.lb.root.updateWorldMatrix(true, true); const a = w.g.localToWorld(new T.Vector3(.5, .45, 0)), b = w.lb.head.localToWorld(new T.Vector3(0, -.2, 0)); w.leash.visible = true; w.leash.position.copy(a).add(b).multiplyScalar(.5); w.leash.scale.set(1, a.distanceTo(b), 1); w.leash.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize()); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '585',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET LADYBUG',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET LADYBUG.'],
  title: 'Gary the ant got a pet ladybug',
  description: 'Its leash is a blade of grass. Every walk ends with it flying away. Bath time takes one raindrop. And then it lands on the cat. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'ladybug', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: ladybugs, also called ladybird beetles, are beetles; their spotted wing covers are called elytra (Encyclopaedia Britannica, "Ladybug"; Britannica Kids, "Ladybug").',
  ],
  setup,
  scenes: [
    {
      say: 'Gary the ant got a pet ladybug.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'leash', 'drop'); w.cr.visible = false; gy(w, -.7, 0, .5, -.2, t); lady(w, .8, 0, .7, Math.PI - .6, t); },
    },
    {
      say: 'Its leash? A blade of grass.',
      show: ['floor', 'path', 'grass', 'g', 'leash'], ...env,
      cam: { pos: [0, 2.2, 5.4], look: [0, 1.1, .5], fov: 44, to: { pos: [0, 2.2, 5], look: [0, 1.1, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'drop'); w.cr.visible = false; const x = -1.6 + p * 1.4; gy(w, x, 0, .6, 0, t, true); lady(w, x + 1.6, 0, .6, 0, t); leash(w); },
    },
    {
      say: 'Every walk? It just flies away.',
      show: ['floor', 'path', 'grass', 'g', 'leash'], ...env,
      cam: { pos: [0, 2.4, 5.6], look: [.2, 1.4, .5], fov: 46, to: { pos: [0, 2.6, 5.6], look: [.4, 1.8, .5], fov: 46 } },
      update: (w, p, t) => { hide(w, 'drop'); w.cr.visible = false; const f = Math.min(1, p * 1.4); gy(w, -.6, f * .9, .6, 0, t); w.g.rotation.z = .3 * f; lady(w, 1 + f * .3, f * 1.8, .6, 0, t, true); leash(w); },
    },
    {
      say: 'Bath time? One raindrop.',
      show: ['floor', 'path', 'grass', 'drop'], ...env,
      cam: { pos: [0, 1.4, 3.2], look: [0, .6, 0], fov: 42, to: { pos: [0, 1.4, 2.9], look: [0, .6, 0], fov: 40 } },
      update: (w, p, t) => { hide(w, 'leash'); w.g.visible = false; w.cr.visible = false; const f = Math.min(1, p * 2); w.drop.position.set(0, 2.6 - f * 2.05, 0); w.drop.scale.set(1 + (f >= 1 ? .15 * Math.sin(t * 10) : 0), 1.1, 1); lady(w, 0, 0, 0, Math.PI - .5, t, false, .32); },
    },
    {
      say: 'Then it landed on the cat\'s nose.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [1.4, 1.6, 3.4], look: [.4, 1.1, -.3], fov: 42, to: { pos: [1.3, 1.5, 3], look: [.4, 1.1, -.3], fov: 40 } },
      update: (w, p, t) => { hide(w, 'leash', 'drop'); ctAt(w, -.4, 0, -.6, .3, .45); w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const n = w.c.head.localToWorld(new T.Vector3(1.35, .05, 0)); const f = Math.min(1, p * 1.6); lady(w, n.x + (1 - f) * 1.4, n.y + (1 - f) * 1, n.z + .05, -Math.PI / 2, t, f < 1, .16); gy(w, 2, 0, -.4, Math.PI - .4, t); },
    },
    {
      say: 'Best pet ladybug name: Dotty, Speckles, or Ruby? Comment below.',
      quiz: { q: 'Best name for a pet ladybug?', options: ['Dotty', 'Speckles', 'Ruby'], answer: 'Fun fact: ladybugs are beetles. Their spotted wing covers are called elytra.' },
      show: ['floor', 'path', 'grass', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'leash', 'drop'); w.cr.visible = false; gy(w, -.7, 0, .5, -.2, t); lady(w, .8, 0, .7, Math.PI - .6, t); },
    },
  ],
};
