// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a giant goldfish rising out of the pond next to Gary on a lily pad.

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

// A big orange cartoon goldfish facing +x: round body, flowing tail, big eyes, round mouth.
function fish(k, parent) {
  const { mat, ball, cone, group } = k;
  const org = mat('#F39C12', { rough: .4 }), lt = mat('#F8C471', { rough: .4 });
  const f = { root: group([0, 0, 0], parent) };
  const b = ball(1, org, [0, 0, 0], f.root); b.scale.set(1.4, 1, .75);
  f.tail = group([-1.3, 0, 0], f.root); const tl = cone(.8, 1.2, lt, [-.5, 0, 0], f.tail, 12); tl.rotation.z = Math.PI / 2; tl.scale.z = .25;
  const top = cone(.4, .8, lt, [-.1, 1.05, 0], f.root, 8); top.scale.z = .2; top.rotation.z = .5;
  f.eyes = []; for (const z of [-1, 1]) { const e = group([.85, .35, z * .48], f.root); ball(.25, mat('#FFFFFF'), [0, 0, 0], e); ball(.12, mat('#111111'), [.12, 0, z * .08], e); f.eyes.push(e); }
  f.mouth = ball(.18, mat('#B03A2E'), [1.38, -.15, 0], f.root); f.mouth.scale.set(.5, 1, 1);
  return f;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.pond = cyl(3.2, 3.2, .04, mat('#3498DB', { rough: .1, glow: .1 }), [0, .03, 0], k.scene, 40); w.pond.castShadow = false;
  w.rim = group(); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; const r = ball(.28 + (i % 3) * .06, mat('#95A5A6', { rough: .9 }), [Math.cos(a) * 3.3, .12, Math.sin(a) * 3.3], w.rim); r.scale.y = .6; }
  w.pads = group(); for (let i = 0; i < 4; i++) { const p = cyl(.35, .35, .03, mat('#27AE60'), [-2 + i * 1.3, .07, -1.6 + (i % 2) * .6], w.pads, 16); p.castShadow = false; }
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.ripple = group(); for (let i = 0; i < 2; i++) { const r = cyl(.6 + i * .4, .6 + i * .4, .01, mat('#AED6F1', { glow: .5 }), [0, .06, 0], w.ripple, 32); r.material.transparent = true; r.material.opacity = .5; r.castShadow = false; }
  w.drops = group(); for (let i = 0; i < 12; i++) { const d = ball(.06, mat('#AED6F1', { glow: .4 }), [0, 0, 0], w.drops); d.userData.a = i / 12 * Math.PI * 2; }
  w.f = fish(k, k.scene);
  w.crumb = box(.12, .08, .1, mat('#E6B85C'), [0, 0, 0], k.scene);
  w.rod = group(); const rd = cyl(.03, .03, 2.4, mat('#6E4B2A'), [0, 1.2, 0], w.rod, 6); w.rod.userData.line = cyl(.008, .008, 1.6, mat('#FDFEFE'), [0, 1.6, 0], k.scene, 4);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
// The giant fish rises out of the pond (y below 0 is hidden under the ground), tilted up, mouth working.
const fsh = (w, x, y, z, ry, t, tilt = .6) => { const f = w.f; f.root.visible = true; f.root.position.set(x, y + .05 * Math.sin(t * 3), z); f.root.rotation.set(0, ry, tilt); f.root.scale.setScalar(1.7); f.tail.rotation.y = .3 * Math.sin(t * 6); f.mouth.scale.set(.5, 1 + .4 * Math.sin(t * 8), 1); w.ripple.position.set(x, 0, z); w.ripple.children.forEach((r, i) => r.scale.setScalar(1.6 + ((t * .8 + i * .5) % 1) * .8)); };
const pad = (w, x, z) => { const p0 = w.pads.children[0]; w.pads.position.set(x - p0.position.x, 0, z - p0.position.z); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '568',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'GIANT GOLDFISH',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'GOLDFISH ARE GIANT'],
  title: 'In this town, goldfish are giant (Gary the ant and the cat)',
  description: 'Gary fed a giant goldfish one crumb. It wanted seconds. Then the cat came to go fishing. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'goldfish', 'giant', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: giant goldfish are made up. Quiz fact: goldfish colour vision is tetrachromatic and includes an ultraviolet-sensitive cone type (Neumeyer, "Tetrachromatic color vision in the goldfish becomes trichromatic under white adaptation light of moderate intensity", Vision Research, 1989; PubMed 2631393).',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, goldfish are giant.',
      show: ['floor', 'pond', 'rim', 'pads', 'trees', 'ripple', 'g'], ...env,
      cam: { pos: [0, 4.6, 10], look: [0, 3.2, 0], fov: 50, to: { pos: [0, 4.6, 9.5], look: [0, 3.2, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'drops', 'crumb', 'rod'); w.rod.userData.line.visible = false; w.cr.visible = false; fsh(w, .5, 1.1, -1.4, -Math.PI / 2 + .3, t, .9); pad(w, -.5, 1.8); gy(w, -.5, .1, 1.8, .4, t); },
    },
    {
      say: 'Gary fed one a crumb.',
      show: ['floor', 'pond', 'rim', 'pads', 'trees', 'ripple', 'g', 'crumb'], ...env,
      cam: { pos: [-.2, 3.2, 8.6], look: [0, 1.8, 0], fov: 50, to: { pos: [-.2, 3.2, 8.2], look: [0, 1.8, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'drops', 'rod'); w.rod.userData.line.visible = false; w.cr.visible = false; fsh(w, .6, 1, -1.2, -Math.PI / 2 + .5, t, .9); pad(w, -.6, 1.6); gy(w, -.6, .1, 1.6, .6, t); const f = Math.min(1, p * 1.4); w.crumb.visible = f < 1; w.crumb.position.set(-.3 + f * 1.4, .5 + Math.sin(f * Math.PI) * 1.4 + f * 1.4, 1.4 - f * 1.5); w.crumb.rotation.z = t * 6; },
    },
    {
      say: 'The fish wanted seconds.',
      show: ['floor', 'pond', 'rim', 'pads', 'trees', 'ripple', 'g'], ...env,
      cam: { pos: [-.6, 2.6, 7.4], look: [-.2, 1.5, .4], fov: 48, to: { pos: [-.6, 2.6, 7], look: [-.2, 1.5, .4], fov: 46 } },
      update: (w, p, t) => { hide(w, 'drops', 'crumb', 'rod'); w.rod.userData.line.visible = false; w.cr.visible = false; const f = Math.min(1, p * 1.5); fsh(w, .4 - f * .2, .6 + f * .3, -1 + f * .6, -Math.PI / 2 + .5, t, .5); w.f.eyes.forEach(e => e.scale.setScalar(1.3)); w.f.mouth.scale.set(.6, 1.6 + .5 * Math.sin(t * 10), 1.2); pad(w, -.6, 1.6); gy(w, -.6, .1, 1.6, .6, t); w.g.rotation.z = .1 * Math.sin(t * 20); },
    },
    {
      say: 'Then the cat came to go fishing.',
      show: ['floor', 'pond', 'rim', 'pads', 'trees', 'g', 'rod'], ...env,
      cam: { pos: [3, 2.8, 8.6], look: [2.6, 1.2, 0], fov: 50, to: { pos: [3, 2.8, 8.2], look: [2.6, 1.2, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'drops', 'crumb', 'ripple'); w.f.root.visible = false; ctAt(w, 4, 0, .6, Math.PI, .36); w.c.head.rotation.z = -.15; w.rod.position.set(3.3, .5, .9); w.rod.rotation.set(0, 0, .9); const T = w.k.THREE; w.rod.updateWorldMatrix(true, true); const tip = w.rod.localToWorld(new T.Vector3(0, 2.4, 0)); const L = w.rod.userData.line; L.visible = true; L.position.set(tip.x, tip.y / 2, tip.z); L.scale.set(1, tip.y / 1.6, 1); L.rotation.set(0, 0, 0); pad(w, -.6, 1.6); gy(w, -.6, .1, 1.6, 0, t); },
    },
    {
      say: 'The fish splashed the cat instead.',
      show: ['floor', 'pond', 'rim', 'pads', 'trees', 'ripple', 'g', 'drops'], ...env,
      cam: { pos: [3, 3, 9.4], look: [2.7, 1.5, 0], fov: 50, to: { pos: [3, 3, 9], look: [2.7, 1.5, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'crumb', 'rod'); w.rod.userData.line.visible = false; const f = Math.min(1, p * 2); fsh(w, 1.2, -.6 + f * 1.4, -.4, 0, t, .3 + f * .5); ctAt(w, 4 + Math.max(0, p - .5) * 2, 0, .6, Math.PI, .36); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.2 : 1.5); const sp = (t * 1.5) % 1; w.drops.position.set(2.8, 1.4, .5); w.drops.children.forEach(d => d.position.set(Math.abs(Math.cos(d.userData.a)) * sp * 2, Math.sin(d.userData.a * 2) * .5 + .3 - sp * .5, Math.sin(d.userData.a) * sp)); w.drops.visible = p > .25; pad(w, -.6, 1.6); gy(w, -.6, .1, 1.6, 0, t); },
    },
    {
      say: 'Best goldfish name: Bubbles, Goldie, or Mister Fins? Comment below.',
      quiz: { q: 'Best name for a giant goldfish?', options: ['Bubbles', 'Goldie', 'Mister Fins'], answer: 'Fun fact: goldfish can see ultraviolet light, which people cannot see.' },
      show: ['floor', 'pond', 'rim', 'pads', 'trees', 'ripple', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [2, 4.6, 10], look: [0, 3.1, 0], fov: 50, to: { pos: [-2, 4.6, 10], look: [0, 3.1, 0] } },
      update: (w, p, t) => { hide(w, 'drops', 'crumb', 'rod'); w.rod.userData.line.visible = false; w.cr.visible = false; fsh(w, .5, 1.1, -1.4, -Math.PI / 2 + .3, t, .9); pad(w, -.5, 1.8); gy(w, -.5, .1, 1.8, .4, t); },
    },
  ],
};
