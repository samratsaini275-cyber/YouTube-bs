// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a teddy-bear-sized brown bear waving next to Gary.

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

function bear(k, parent) {
  const { mat, ball, cyl, group } = k;
  const br = mat('#6E4A2E', { rough: .9 }), tan = mat('#C9A27A');
  const g = { root: group([0, 0, 0], parent) };
  g.body = group([0, 0, 0], g.root);
  const b = ball(1.2, br, [0, 2.5, 0], g.body); b.scale.set(1, 1.2, .9); const bl = ball(.8, tan, [0, 2.3, .5], g.body); bl.scale.set(.9, 1.1, .5);
  g.head = group([0, 4.3, 0], g.body); ball(.85, br, [0, 0, 0], g.head); const mz = ball(.4, tan, [0, -.2, .72], g.head); mz.scale.set(1.1, .8, .7);
  ball(.13, mat('#111111'), [0, -.05, 1.0], g.head);
  for (const x of [-1, 1]) { ball(.1, mat('#111111'), [x * .3, .22, .76], g.head); ball(.3, br, [x * .6, .7, 0], g.head); ball(.15, tan, [x * .6, .72, .14], g.head); }
  g.mouth = ball(.12, mat('#4A2A1A'), [0, -.42, .88], g.head); g.mouth.scale.set(1.5, .5, .5);
  g.arms = []; for (const x of [-1, 1]) { const a = group([x * 1, 3.3, 0], g.body); cyl(.32, .28, 1.8, br, [0, -.9, 0], a, 10); ball(.34, br, [0, -1.85, 0], a); a.rotation.z = x * .3; g.arms.push(a); }
  g.legs = []; for (const x of [-1, 1]) { const l = group([x * .55, 1.3, 0], g.body); cyl(.38, .34, 1.2, br, [0, -.6, 0], l, 10); const f = ball(.4, br, [0, -1.2, .2], l); f.scale.set(1, .5, 1.3); g.legs.push(l); }
  return g;
}
// A teddy bear is the bear model in light tan with a red bow.
function teddy(k, parent) { const g = bear(k, parent); const tn = k.mat('#D9A86C', { rough: .95 }); g.root.traverse(o => { if (o.material && o.material.color && o.material.color.getHexString() === '6e4a2e') o.material = tn; }); const bow = k.box(.9, .3, .2, k.mat('#E74C3C'), [0, 3.55, .75], g.body); return g; }

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#C9A27A', 0);
  w.wall = group(); box(40, 20, .5, mat('#F9E79F'), [0, 10, -3], w.wall);
  w.shelf = group(); box(4.2, .12, 1, mat('#8E5B2B'), [0, 1.6, -1.6], w.shelf); for (const x of [-2, 2]) box(.12, 1.6, 1, mat('#8E5B2B'), [x, .8, -1.6], w.shelf);
  w.teds = [teddy(k, k.scene), teddy(k, k.scene)];
  w.b = bear(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const bp = (g, x, y, z, ry, s) => { g.root.visible = true; g.root.position.set(x, y, z); g.root.rotation.set(0, ry, 0); g.root.scale.setScalar(s); g.head.rotation.set(0, 0, 0); g.mouth.scale.set(1.5, .5, .5); g.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * .3)); };
const shelfRow = (w, realX) => { const xs = [-1.2, 0, 1.2]; let j = 0; xs.forEach(x => { if (Math.abs(x - realX) < .01) bp(w.b, x, 1.66, -1.5, 0, .2); else bp(w.teds[j++], x, 1.66, -1.5, 0, .2); }); };
const env = { sky: '#F9E79F', lightAt: [2, 6, 6], lightDist: 20 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);
const noTeds = (w) => w.teds.forEach(g => g.root.visible = false);

export default {
  id: '572',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY BEARS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'BEARS ARE TINY'],
  title: 'In this town, bears are tiny (Gary the ant and the cat)',
  description: 'A tiny bear blended in with the teddy bears. Nobody could tell which was which. Then the cat came by. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'bear', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: teddy-bear-sized bears are made up. Quiz fact: grizzly bears can run as fast as 56 km (35 miles) per hour over short distances (Encyclopaedia Britannica, "How Fast Can Bears Run?").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, bears are tiny.',
      show: ['floor', 'wall', 'g'], ...env,
      cam: { pos: [0, 3.6, 6.2], look: [0, 1.2, .4], fov: 44, to: { pos: [0, 3.6, 5.8], look: [0, 1.2, .4], fov: 42 } },
      update: (w, p, t) => { hide(w, 'shelf'); noTeds(w); w.cr.visible = false; bp(w.b, .6, 0, .7, -.3, .16); w.b.arms[1].rotation.set(0, 0, 2.4 + .3 * Math.sin(t * 8)); w.b.mouth.scale.set(1.5, 1.4, .5); gy(w, -.5, 0, 0, -.3, t); },
    },
    {
      say: 'One blended in with the teddy bears.',
      show: ['floor', 'wall', 'shelf'], ...env,
      cam: { pos: [0, 2.4, 4.6], look: [0, 2, -1.5], fov: 44, to: { pos: [0, 2.4, 4.2], look: [0, 2, -1.5], fov: 42 } },
      update: (w, p, t) => { w.g.visible = false; w.cr.visible = false; shelfRow(w, 0); },
    },
    {
      say: 'Nobody could tell which was which.',
      show: ['floor', 'wall', 'shelf', 'g'], ...env,
      cam: { pos: [.4, 2.3, 4.2], look: [0, 1.8, -1.5], fov: 48, to: { pos: [-.4, 2.3, 4.2], look: [0, 1.8, -1.5], fov: 48 } },
      update: (w, p, t) => { w.cr.visible = false; shelfRow(w, 1.2); gy(w, 0, 1.66, -1.1, Math.PI / 2 + .6 * Math.sin(t * 2), t); },
    },
    {
      say: 'Then the cat came by.',
      show: ['floor', 'wall', 'shelf'], ...env,
      cam: { pos: [0, 2.8, 7], look: [0, 1.5, -1], fov: 50, to: { pos: [0, 2.8, 6.6], look: [0, 1.5, -1], fov: 48 } },
      update: (w, p, t) => { w.g.visible = false; shelfRow(w, 1.2); ctAt(w, -2.8 + Math.min(1, p * 1.3) * 2.2, 0, -.2, 0, .42); w.c.head.rotation.z = -.2; },
    },
    {
      say: 'The real one growled. The cat left.',
      show: ['floor', 'wall', 'shelf'], ...env,
      cam: { pos: [.2, 2.8, 7], look: [.2, 1.5, -1], fov: 50, to: { pos: [.2, 2.8, 6.6], look: [.2, 1.5, -1], fov: 48 } },
      update: (w, p, t) => { w.g.visible = false; shelfRow(w, 1.2); w.b.mouth.scale.set(1.8, 2.2, .6); w.b.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 2.4)); w.b.root.position.y += .03 * Math.sin(t * 30); const f = Math.max(0, (p - .45) * 2); ctAt(w, -.6 - f * 3, Math.abs(Math.sin(t * 9)) * .2 * (f > 0 ? 1 : 0), -.4, f > 0 ? Math.PI : 0, .42); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.2 : 1.5); },
    },
    {
      say: 'Best tiny bear name: Fuzzy, Biscuit, or Grizzly Junior? Comment below.',
      quiz: { q: 'Best name for a tiny bear?', options: ['Fuzzy', 'Biscuit', 'Grizzly Junior'], answer: 'Fun fact: grizzly bears can run up to 56 kilometres per hour.' },
      show: ['floor', 'wall', 'g'], sky: '#F9E79F', lightAt: [2, 6, 6], lightDist: 20,
      cam: { pos: [1, 3.6, 6.2], look: [0, 1.2, .4], fov: 44, to: { pos: [-1, 3.6, 6.2], look: [0, 1.2, .4] } },
      update: (w, p, t) => { hide(w, 'shelf'); noTeds(w); w.cr.visible = false; bp(w.b, .6, 0, .7, -.3, .16); w.b.arms[1].rotation.set(0, 0, 2.4 + .3 * Math.sin(t * 8)); gy(w, -.5, 0, 0, -.3, t); },
    },
  ],
};
