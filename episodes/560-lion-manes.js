// Narrative 30: "What Would Happen If… (season 12: tiny animals and animal-part humans)". Replaces the skunk-tail script (duplicate of 336).
// Hook: the premise as a question under 2 s; first frame shows a person with a huge fluffy lion mane.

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

// A big fluffy lion mane: a ring of tufts around the face plus a full back.
function mane(k, p) { const m1 = k.mat('#A0522D', { rough: .95 }), m2 = k.mat('#C0703A', { rough: .95 }); p.mane = k.group([0, 0, -.15], p.head); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const b = k.ball(.42, i % 2 ? m1 : m2, [Math.cos(a) * .95, Math.sin(a) * .95 + .05, 0], p.mane); b.scale.set(1, 1, .8); } const bk = k.ball(1.1, m1, [0, .05, -.45], p.mane); bk.scale.set(1, 1, .6); }

function setup(k) {
  const { mat, box, cyl, ball, cone, group } = k;
  const w = { k };
  w.ground = k.ground('#7FB069', 0);
  w.floor = k.ground('#D8C9A8', .01);
  w.wall = group(); box(40, 20, .5, mat('#FCF3CF'), [0, 10, -5], w.wall);
  w.p = person(k, k.scene, '#2E86C1'); w.pp = w.p.root; mane(k, w.p);
  w.hats = group(); const hc = ['#E74C3C', '#27AE60', '#8E44AD']; for (let i = 0; i < 3; i++) { const h = group([0, 0, 0], w.hats); cyl(.35, .4, .35, mat(hc[i]), [0, .18, 0], h, 16); cyl(.6, .6, .04, mat(hc[i]), [0, .02, 0], h, 16); h.userData.i = i; }
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const stand = (w, x, z, ry) => { w.pp.position.set(x, 0, z); w.pp.rotation.set(0, ry, 0); w.p.head.rotation.set(0, 0, 0); w.p.mouth.scale.set(1, 1, 1); w.p.eyes.forEach(e => e.scale.set(1, 1, 1)); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);
const env = { sky: '#FCF3CF', lightAt: [0, 6, 5], lightDist: 14 };

export default {
  id: '560',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'THE LION MANES',
  year: 'WHAT WOULD HAPPEN IF…',
  hook: ['WHAT IF WE HAD', 'LION MANES?'],
  title: 'What would happen if we had lion manes?',
  description: 'Every day is a bad hair day. No hat fits. And the cat moves in. (A made-up body upgrade.)',
  tags: ['whatif', 'funny', 'lion', 'mane', 'comedy', 'shorts'],
  sources: ['Comedy sketch: human lion manes are made up. Quiz fact: the female lion never has a mane, and some male lions lack a mane altogether (Britannica Students, "Lion").'],
  setup,
  scenes: [
    { say: 'What if we had lion manes?', show: ['floor', 'wall', 'pp'], ...env,
      cam: { pos: [1.6, 4.8, 8], look: [0, 3.4, 0], fov: 48, to: { pos: [1.4, 4.8, 7.4], look: [0, 3.4, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'hats'); w.cr.visible = false; stand(w, 0, 0, .2); pose(w.p, .4); w.p.mouth.scale.set(1.2, 1.8, 1); w.p.mane.scale.setScalar(1 + .04 * Math.sin(t * 4)); } },
    { say: 'Bad hair day? Every day.', show: ['floor', 'wall', 'pp'], ...env,
      cam: { pos: [.4, 4.2, 6], look: [0, 3.3, 0], fov: 46, to: { pos: [.4, 4.2, 5.6], look: [0, 3.3, 0], fov: 44 } },
      update: (w, p, t) => { hide(w, 'hats'); w.cr.visible = false; stand(w, 0, 0, 0); w.p.arms.forEach(a => a.rotation.set(0, 0, a.userData.s * 2.6)); w.p.eyes.forEach(e => e.scale.set(1, .6, 1)); w.p.mane.scale.set(1.15 + .1 * Math.sin(t * 9), 1.15 + .1 * Math.cos(t * 7), 1); } },
    { say: 'Hats? None of them fit.', show: ['floor', 'wall', 'pp', 'hats'], ...env,
      cam: { pos: [1, 4.6, 7], look: [0, 3.4, 0], fov: 48, to: { pos: [1, 4.6, 6.6], look: [0, 3.4, 0], fov: 46 } },
      update: (w, p, t) => { w.cr.visible = false; stand(w, 0, 0, .1); pose(w.p, .3); w.p.mouth.scale.set(.8, 1, 1); const k = Math.min(2, Math.floor(p * 3)); w.hats.children.forEach((h, i) => { h.visible = i === k; const f = (p * 3) % 1; h.scale.setScalar(1.3); h.position.set(.1 * Math.sin(t * 8) + (f > .5 ? (f - .5) * 3 : 0), 4.45 + (f > .5 ? (.5 - f) * 3 : 0), .3); h.rotation.z = f > .5 ? -(f - .5) * 3 : .3 * Math.sin(t * 6); }); } },
    { say: 'And the cat? It moved in.', show: ['floor', 'wall', 'pp'], ...env,
      cam: { pos: [1.2, 5.4, 5.6], look: [0, 3.9, 0], fov: 46, to: { pos: [1.2, 5.4, 5.2], look: [0, 3.9, 0], fov: 44 } },
      update: (w, p, t) => { hide(w, 'hats'); stand(w, 0, 0, .3); pose(w.p, .2); w.p.eyes.forEach(e => e.scale.set(1.2, 1.2, 1)); ctAt(w, .25, 4.3, .05, -.3, .2); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .3 : .2); w.c.body.scale.set(1.4, .9 + .04 * Math.sin(t * 2), 1); } },
    { say: 'A lion mane: majestic, fluffy, or too hot? Comment below.',
      quiz: { q: 'Would you want a lion mane?', options: ['Majestic', 'Fluffy', 'Too hot'], answer: 'Fun fact: female lions never grow a mane, and some males do not either.' },
      show: ['floor', 'pp'], sky: '#274B73', lightAt: [0, 5, 4], lightDist: 12,
      cam: { pos: [1.4, 4.6, 8], look: [0, 3.3, 0], fov: 48, to: { pos: [-1.4, 4.6, 8], look: [0, 3.3, 0] } },
      update: (w, p, t) => { hide(w, 'hats', 'wall'); w.cr.visible = false; stand(w, 0, 0, 0); pose(w.p, .4); w.p.mane.scale.setScalar(1 + .04 * Math.sin(t * 4)); } },
  ],
};
