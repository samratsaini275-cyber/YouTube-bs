// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a giant friendly purple spider smiling next to tiny Gary.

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

// A big friendly cartoon spider: round purple body, big eyes, eight bent legs. Faces +z.
function spider(k, parent) {
  const { mat, ball, group } = k;
  const pu = mat('#6C3483', { rough: .8 }), dk = mat('#4A235A');
  const s = { root: group([0, 0, 0], parent) };
  s.body = group([0, 1.2, 0], s.root);
  const ab = ball(1, pu, [0, .2, -1.1], s.body); ab.scale.set(1, .85, 1.1);
  s.head = group([0, 0, .4], s.body); ball(.7, pu, [0, 0, 0], s.head);
  for (const x of [-.25, .25]) { ball(.22, mat('#FFFFFF'), [x, .2, .55], s.head); ball(.11, mat('#111111'), [x, .2, .74], s.head); }
  s.smile = ball(.12, mat('#F5B7B1'), [0, -.22, .64], s.head); s.smile.scale.set(1.6, .6, .5);
  s.legs = [];
  for (const side of [-1, 1]) for (let i = 0; i < 4; i++) { const z = .5 - i * .45; const a = [side * .5, 0, z], b = [side * 1.5, .7, z * 1.4], c = [side * 2.1, -1.2, z * 1.7]; const L = group([0, 0, 0], s.body); seg(k, a, b, dk, L, .09); seg(k, b, c, dk, L, .08); L.userData.i = i; L.userData.side = side; s.legs.push(L); }
  return s;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  w.posts = group(); for (const x of [-1.6, 1.6]) cyl(.08, .1, 1.6, mat('#6E4B2A'), [x, .8, 0], w.posts, 8);
  // A web hammock: radial strands and rings in a horizontal disc, hung between the posts.
  w.web = group(); const wm = mat('#FDFEFE', { glow: .3 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI; const st = box(3.2, .02, .02, wm, [0, 0, 0], w.web); st.rotation.y = a; st.castShadow = false; }
  for (const r of [.5, 1, 1.5]) for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * Math.PI * 2, len = 2 * r * Math.sin(Math.PI / 16); const st = box(len, .02, .02, wm, [Math.cos(a) * r, 0, Math.sin(a) * r], w.web); st.rotation.y = -a + Math.PI / 2; st.castShadow = false; }
  w.sp = spider(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const spx = (w, x, z, ry, s, t, walk = false) => { const sp = w.sp; sp.root.visible = true; sp.root.position.set(x, 0, z); sp.root.rotation.set(0, ry, 0); sp.root.scale.setScalar(s); sp.legs.forEach(L => L.rotation.set(walk ? .15 * Math.sin(t * 10 + L.userData.i * 1.5 + (L.userData.side > 0 ? Math.PI : 0)) : 0, 0, 0)); sp.body.position.y = 1.2 + .05 * Math.sin(t * 3); };
// The hammock sags in the middle; dip = how far.
const hammock = (w, scale, dip, t) => { w.web.visible = true; w.posts.visible = true; w.web.position.set(0, 1.2 - dip, 0); w.web.scale.set(scale, 1, scale * .55); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '576',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'GIANT SPIDERS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'SPIDERS ARE GIANT'],
  title: 'In this town, spiders are giant (Gary the ant and the cat)',
  description: 'A giant friendly spider built Gary a web hammock. Gary napped in it. Then the cat jumped in. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'spider', 'giant', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: giant spiders are made up. Quiz fact: some spiders spin silks that are stronger than steel piano wire (Britannica Students, "Spider").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, spiders are giant.',
      show: ['floor', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 5.8, 9.4], look: [0, 4.2, 0], fov: 50, to: { pos: [0, 5.8, 8.9], look: [0, 4.2, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'web', 'posts'); w.cr.visible = false; spx(w, .4, -1.2, -.3, 1.3, t); gy(w, -.8, 0, .8, .4, t); },
    },
    {
      say: 'One built Gary a web hammock.',
      show: ['floor', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [0, 4, 7.5], look: [0, 1.6, 0], fov: 50, to: { pos: [0, 4, 7], look: [0, 1.6, 0], fov: 48 } },
      update: (w, p, t) => { w.cr.visible = false; hammock(w, Math.min(1, .1 + p * 1.2), 0, t); spx(w, 1.2 - p * .6, -2, -.4, .9, t, true); gy(w, -1.6, 0, 1.6, .4, t); },
    },
    {
      say: 'Gary napped in it.',
      show: ['floor', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.6, 3, 4.6], look: [0, 1.1, 0], fov: 48, to: { pos: [.6, 3, 4.2], look: [0, 1.1, 0], fov: 46 } },
      update: (w, p, t) => { w.cr.visible = false; hammock(w, 1, .15, t); w.web.rotation.x = .05 * Math.sin(t * 1.5); spx(w, 1.8, -2.2, -.6, .9, t); gy(w, 0, 1.08, 0, .3, t); w.g.rotation.z = .03 * Math.sin(t * 2); },
    },
    {
      say: 'Then the cat jumped in.',
      show: ['floor', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.6, 3.4, 6], look: [0, 1.4, 0], fov: 50, to: { pos: [.6, 3.4, 5.6], look: [0, 1.4, 0], fov: 48 } },
      update: (w, p, t) => { w.sp.root.visible = false; const f = Math.min(1, p * 1.5); hammock(w, 1, .15 + (f >= 1 ? .35 : 0), t); ctAt(w, 2.8 - f * 1.9, 1.1 + Math.sin(f * Math.PI) * 1.6 - (f >= 1 ? .35 : 0), -.3, Math.PI + .5 * f, .3); gy(w, -.9, 1.08 - (f >= 1 ? .35 : 0), .3, .3, t); },
    },
    {
      say: 'The web held. The cat got stuck.',
      show: ['floor', 'trees', 'fence', 'g'], ...env,
      cam: { pos: [.4, 3, 5], look: [0, .9, 0], fov: 48, to: { pos: [.4, 3, 4.6], look: [0, .9, 0], fov: 46 } },
      update: (w, p, t) => { const b = .5 + .08 * Math.sin(t * 6) * (1 - p); hammock(w, 1, b, t); ctAt(w, .9, 1.2 - b, -.3, Math.PI + .5, .3); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 2.2 : 1.5); w.c.paw.position.set(.8, .5 + .2 * Math.abs(Math.sin(t * 8)), .9); gy(w, -1, 1.2 - b, .4, .3, t); spx(w, 1.8, -2.2, -.6, .9, t); w.sp.smile.scale.set(2.2, .9, .5); },
    },
    {
      say: 'Best nap spot: a hammock, a sofa, or a sunny window? Comment below.',
      quiz: { q: 'What is the best nap spot?', options: ['A hammock', 'A sofa', 'A sunny window'], answer: 'Fun fact: some spiders spin silk that is stronger than steel piano wire.' },
      show: ['floor', 'trees', 'fence', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [2, 5.8, 9.4], look: [0, 4.2, 0], fov: 50, to: { pos: [-2, 5.8, 9.4], look: [0, 4.2, 0] } },
      update: (w, p, t) => { hide(w, 'web', 'posts'); w.cr.visible = false; spx(w, .4, -1.2, -.3, 1.3, t); gy(w, -.8, 0, .8, .4, t); },
    },
  ],
};
