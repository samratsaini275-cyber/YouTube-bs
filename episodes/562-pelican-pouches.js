// Narrative 30: "What Would Happen If… (season 12: tiny animals and animal-part humans)". Replaces the duck-feet script (duplicate of 289).
// Hook: the premise as a question under 2 s; first frame shows a person with a big stretchy pelican pouch under the chin.

function person(k, parent, shirt) {
  const { mat, cyl, ball, group, box } = k;
  const p = { root: group([0, 0, 0], parent) };
  cyl(.8, .85, 2.6, mat(shirt), [0, 1.3, 0], p.root, 14);
  p.arms = [-1, 1].map(s => { const a = group([s * .95, 2.4, 0], p.root); cyl(.18, .18, 1.6, mat(shirt), [0, -.8, 0], a, 8); ball(.22, mat('#F2C9A0'), [0, -1.65, 0], a); a.userData.s = s; return a; });
  p.head = group([0, 3.3, 0], p.root); ball(.75, mat('#F2C9A0'), [0, 0, 0], p.head);
  p.eyes = []; for (const x of [-.28, .28]) { const e = group([x, .2, .66], p.head); ball(.14, mat('#FFFFFF'), [0, 0, 0], e); ball(.07, mat('#111111'), [0, 0, .1], e); p.eyes.push(e); }
  p.mouth = box(.4, .08, .05, mat('#5A2A1A'), [0, -.3, .72], p.head);
  box(1.3, .3, 1.3, mat('#3A2A1A'), [0, .7, -.1], p.head);
  return p;
}
const pose = (p, out, fwd = 0) => p.arms.forEach(a => a.rotation.set(-fwd, 0, a.userData.s * out));
const trot = (d, t, sp = 18) => d.legs.forEach((l, i) => l.rotation.z = .5 * Math.sin(t * sp + i * Math.PI / 2));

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

// A stretchy pelican pouch under the chin; p.pouch scales to show how full it is.
function pouch(k, p) { const pm = k.mat('#F0A868', { rough: .5 }); p.pouch = k.group([0, -.55, .45], p.head); const b = k.ball(.55, pm, [0, -.2, 0], p.pouch); b.scale.set(1, .9, .9); p.bill = k.box(.5, .12, .9, k.mat('#E59866'), [0, .1, .25], p.pouch); }

function setup(k) {
  const { mat, box, cyl, ball, cone, group } = k;
  const w = { k };
  w.ground = k.ground('#7FB069', 0);
  w.floor = k.ground('#D8C9A8', .01);
  w.wall = group(); box(40, 20, .5, mat('#D6EAF8'), [0, 10, -5], w.wall);
  w.p = person(k, k.scene, '#16A085'); w.pp = w.p.root; pouch(k, w.p);
  w.lunch = group(); box(.3, .1, .3, mat('#F5CBA7'), [0, 0, 0], w.lunch); box(.3, .04, .3, mat('#58D68D'), [0, .06, 0], w.lunch); const ap = ball(.12, mat('#E74C3C'), [.25, .05, .1], w.lunch);
  w.spray = group(); for (let i = 0; i < 10; i++) { const d = ball(.06, mat('#5DADE2', { glow: .4 }), [0, 0, 0], w.spray); d.userData.i = i; d.castShadow = false; }
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const stand = (w, x, z, ry) => { w.pp.position.set(x, 0, z); w.pp.rotation.set(0, ry, 0); w.p.head.rotation.set(0, 0, 0); w.p.mouth.scale.set(1, 1, 1); w.p.eyes.forEach(e => e.scale.set(1, 1, 1)); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);
const env = { sky: '#D6EAF8', lightAt: [0, 6, 5], lightDist: 14 };
const fill = (w, s) => w.p.pouch.children[0].scale.set(s, .9 * s, .9 * s);

export default {
  id: '562',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'THE PELICAN POUCHES',
  year: 'WHAT WOULD HAPPEN IF…',
  hook: ['WHAT IF WE HAD', 'PELICAN POUCHES?'],
  title: 'What would happen if we had pelican pouches?',
  description: 'A built-in lunch box. A pocket full of pool water. And the cat finds a new bed. (A made-up body upgrade.)',
  tags: ['whatif', 'funny', 'pelican', 'pouch', 'comedy', 'shorts'],
  sources: ['Comedy sketch: human pelican pouches are made up. Quiz fact: a pelican\'s pouch holds about 3 gallons (11 litres) when full, more than the bird\'s stomach (Britannica Students and Britannica Kids, "Pelican").'],
  setup,
  scenes: [
    { say: 'What if we had pelican pouches?', show: ['floor', 'wall', 'pp'], ...env,
      cam: { pos: [2, 4.6, 7.6], look: [0, 3.2, 0], fov: 48, to: { pos: [1.8, 4.6, 7], look: [0, 3.2, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'lunch', 'spray'); w.cr.visible = false; stand(w, 0, 0, .5); pose(w.p, .4); w.p.mouth.scale.set(1.2, 1.8, 1); fill(w, 1 + .08 * Math.sin(t * 4)); } },
    { say: 'Lunch box? Built in.', show: ['floor', 'wall', 'pp', 'lunch'], ...env,
      cam: { pos: [1.4, 4, 5.6], look: [0, 3, .3], fov: 46, to: { pos: [1.4, 4, 5.2], look: [0, 3, .3], fov: 44 } },
      update: (w, p, t) => { hide(w, 'spray'); w.cr.visible = false; stand(w, 0, 0, .4); w.p.arms[1].rotation.set(-1.2, 0, .3); const f = Math.min(1, p * 1.6); w.p.root.updateWorldMatrix(true, true); const T = w.k.THREE; const q = w.p.pouch.localToWorld(new T.Vector3(0, -.1, .2)); w.lunch.visible = f < 1; w.lunch.position.set(q.x + .6 * (1 - f), q.y + .6 * (1 - f), q.z + .3); fill(w, 1 + f * .35); } },
    { say: 'The pool? Brought some home.', show: ['floor', 'wall', 'pp', 'spray'], ...env,
      cam: { pos: [2, 4.2, 6.6], look: [.6, 3, 0], fov: 48, to: { pos: [2, 4.2, 6.2], look: [.6, 3, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'lunch'); w.cr.visible = false; stand(w, -.4, 0, .9); pose(w.p, .3); fill(w, 1.6 - Math.max(0, p - .5) * .8); const on = p > .5; w.spray.visible = on; w.p.mouth.scale.set(1.3, on ? 2.4 : 1, 1); w.p.root.updateWorldMatrix(true, true); const T = w.k.THREE; const m = w.p.head.localToWorld(new T.Vector3(0, -.3, .8)); w.spray.children.forEach(d => { const f = (t * 1.8 + d.userData.i / 10) % 1; d.position.set(m.x + f * 2, m.y + Math.sin(f * Math.PI) * .6 - f * .6, m.z + (d.userData.i % 3 - 1) * .1); }); } },
    { say: 'And the cat? It took a nap in there.', show: ['floor', 'wall', 'pp'], ...env,
      cam: { pos: [1.2, 3.8, 5], look: [0, 2.9, .3], fov: 46, to: { pos: [1.2, 3.8, 4.6], look: [0, 2.9, .3], fov: 44 } },
      update: (w, p, t) => { hide(w, 'lunch', 'spray'); stand(w, 0, 0, .35); pose(w.p, .2); w.p.eyes.forEach(e => e.scale.set(1, .7, 1)); fill(w, 1.5); w.p.root.updateWorldMatrix(true, true); const T = w.k.THREE; const q = w.p.pouch.localToWorld(new T.Vector3(0, .1, .2)); ctAt(w, q.x + .15, q.y - .1, q.z + .1, .4, .16); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .3 : .2); w.c.body.scale.set(1.4, .9 + .04 * Math.sin(t * 2), 1); } },
    { say: 'A pelican pouch: handy, silly, or amazing? Comment below.',
      quiz: { q: 'Would you want a pelican pouch?', options: ['Handy', 'Silly', 'Amazing'], answer: 'Fun fact: a pelican\'s pouch can hold about 11 litres of water.' },
      show: ['floor', 'pp'], sky: '#274B73', lightAt: [0, 5, 4], lightDist: 12,
      cam: { pos: [1.4, 4.6, 7.6], look: [0, 3.2, 0], fov: 48, to: { pos: [-1.4, 4.6, 7.6], look: [0, 3.2, 0] } },
      update: (w, p, t) => { hide(w, 'lunch', 'spray', 'wall'); w.cr.visible = false; stand(w, 0, 0, .3); pose(w.p, .4); fill(w, 1 + .08 * Math.sin(t * 4)); } },
  ],
};
