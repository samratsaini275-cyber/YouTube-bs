// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows two tiny otters floating on their backs in a bird bath, holding paws, next to Gary.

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

// A small cartoon otter lying on its back (belly up, +y), head toward +x.
function otter(k, parent) {
  const { mat, ball, cyl, group } = k;
  const br = mat('#7E5A3C', { rough: .85 }), cr = mat('#EAD7B7', { rough: .85 });
  const o = { root: group([0, 0, 0], parent) };
  const b = ball(1, br, [0, 0, 0], o.root); b.scale.set(1.6, .7, .8);
  const bl = ball(.8, cr, [.2, .35, 0], o.root); bl.scale.set(1.5, .4, .7);
  o.head = group([1.6, .2, 0], o.root); ball(.65, br, [0, 0, 0], o.head); const fc = ball(.5, cr, [.1, .3, 0], o.head); fc.scale.set(1, .7, 1);
  for (const z of [-.25, .25]) { ball(.09, mat('#111111'), [.2, .55, z], o.head); ball(.14, br, [-.2, .2, z * 2.2], o.head); }
  ball(.1, mat('#3A2A1A'), [.5, .52, 0], o.head);
  o.paws = [-1, 1].map(z => { const p = ball(.22, br, [.9, .55, z * .45], o.root); return p; });
  const tl = cyl(.25, .1, 1.2, br, [-2, 0, 0], o.root, 8); tl.rotation.z = Math.PI / 2; tl.scale.z = .5;
  return o;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.fence = group(); for (let i = 0; i < 14; i++) box(.12, .8, .12, mat('#FDFEFE'), [-6.5 + i, .4, -2.5], w.fence); box(14, .1, .08, mat('#FDFEFE'), [0, .6, -2.5], w.fence);
  // Bird bath: pedestal, shallow basin, water surface on top, rim of stones.
  w.bath = group(); const stn = mat('#BDC3C7', { rough: .7 }); cyl(.18, .3, 1, stn, [0, .5, 0], w.bath, 16); cyl(1, .7, .2, stn, [0, 1.05, 0], w.bath, 28); w.water = cyl(.92, .92, .02, mat('#5DADE2', { rough: .1, glow: .1 }), [0, 1.16, 0], w.bath, 28); w.water.castShadow = false; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; ball(.07, stn, [Math.cos(a) * .97, 1.16, Math.sin(a) * .97], w.bath); }
  w.splash = group(); for (let i = 0; i < 10; i++) { const d = ball(.04, mat('#AED6F1', { glow: .4 }), [0, 0, 0], w.splash); d.userData.a = i / 10 * Math.PI * 2; d.castShadow = false; }
  w.ots = [otter(k, k.scene), otter(k, k.scene)];
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const OS = .17;
// Two otters float side by side on their backs, holding paws (inner paws meet in the middle).
const float = (w, cx, y, cz, t, rock = .06, spin = 0) => { w.ots.forEach((o, i) => { const s = i ? 1 : -1; o.root.visible = true; o.root.scale.setScalar(OS); o.root.position.set(cx, y + .02 * Math.sin(t * 2 + i), cz + s * .17); o.root.rotation.set(rock * Math.sin(t * 2 + i), spin + .5, 0); o.paws[i ? 0 : 1].position.set(.9, .55, s * -.75); }); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '582',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'TINY OTTERS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'OTTERS ARE TINY'],
  title: 'In this town, otters are tiny (Gary the ant and the cat)',
  description: 'Two tiny otters napped in the bird bath, holding paws so they would not drift apart. Then the cat made a wave. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'otter', 'tiny', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: ant-sized otters are made up. Quiz fact: to avoid drifting away while sleeping, sea otters float on their backs, sometimes holding each other\'s forefeet to create rafts (Encyclopaedia Britannica, "Sea otter").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, otters are tiny.',
      show: ['floor', 'path', 'trees', 'fence', 'g', 'bath'], ...env,
      cam: { pos: [0, 2.9, 3], look: [0, 1.75, 0], fov: 44, to: { pos: [0, 2.9, 2.7], look: [0, 1.75, 0], fov: 42 } },
      update: (w, p, t) => { hide(w, 'splash'); w.cr.visible = false; w.bath.position.set(.3, 0, 0); float(w, .25, 1.2, .05, t); gy(w, -.55, 1.16, -.45, -.5, t); },
    },
    {
      say: 'Two napped in the bird bath.',
      show: ['floor', 'path', 'trees', 'fence', 'bath'], ...env,
      cam: { pos: [0, 2.4, 2.4], look: [0, 1.15, 0], fov: 42, to: { pos: [0, 2.4, 2.1], look: [0, 1.15, 0], fov: 40 } },
      update: (w, p, t) => { hide(w, 'splash'); w.g.visible = false; w.cr.visible = false; w.bath.position.set(0, 0, 0); float(w, 0, 1.2, 0, t, .04, t * .2); },
    },
    {
      say: 'Holding paws so they would not drift apart.',
      show: ['floor', 'path', 'trees', 'fence', 'bath'], ...env,
      cam: { pos: [.2, 2.7, 1.2], look: [0, 1.2, 0], fov: 40, to: { pos: [.2, 2.6, 1.05], look: [0, 1.2, 0], fov: 38 } },
      update: (w, p, t) => { hide(w, 'splash'); w.g.visible = false; w.cr.visible = false; w.bath.position.set(0, 0, 0); float(w, 0, 1.2, 0, t, .04, .3); },
    },
    {
      say: 'Then the cat made a wave.',
      show: ['floor', 'path', 'trees', 'fence', 'bath', 'splash'], ...env,
      cam: { pos: [-.4, 2.8, 5.2], look: [.3, 1.4, 0], fov: 48, to: { pos: [-.4, 2.8, 4.8], look: [.3, 1.4, 0], fov: 46 } },
      update: (w, p, t) => { w.g.visible = false; w.bath.position.set(0, 0, 0); ctAt(w, 1.5, 0, -.4, Math.PI + .4, .4); w.c.paw.position.set(1.1, 1.4 + .3 * Math.sin(t * 9), .9); const sp = (t * 1.6) % 1; w.splash.position.set(.4, 1.25, 0); w.splash.children.forEach(d => d.position.set(Math.cos(d.userData.a) * sp * .8, Math.sin(sp * Math.PI) * .4, Math.sin(d.userData.a) * sp * .6)); float(w, 0, 1.2, 0, t, .4, .2 * Math.sin(t * 3)); },
    },
    {
      say: 'They just held on tighter.',
      show: ['floor', 'path', 'trees', 'fence', 'bath'], ...env,
      cam: { pos: [.2, 2.7, 1.2], look: [0, 1.2, 0], fov: 40, to: { pos: [.2, 2.6, 1.05], look: [0, 1.2, 0], fov: 38 } },
      update: (w, p, t) => { hide(w, 'splash'); w.g.visible = false; w.cr.visible = false; w.bath.position.set(0, 0, 0); float(w, 0, 1.2, 0, t, .08, .3); w.ots.forEach((o, i) => o.root.position.z = (i ? 1 : -1) * .14); },
    },
    {
      say: 'Cutest way to nap: holding paws, curled up, or on your back? Comment below.',
      quiz: { q: 'What is the cutest way to nap?', options: ['Holding paws', 'Curled up', 'On your back'], answer: 'Fun fact: sea otters sometimes hold paws while they sleep, so they don\'t float apart.' },
      show: ['floor', 'path', 'trees', 'fence', 'g', 'bath'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1, 2.9, 3], look: [0, 1.75, 0], fov: 44, to: { pos: [-1, 2.9, 3], look: [0, 1.75, 0] } },
      update: (w, p, t) => { hide(w, 'splash'); w.cr.visible = false; w.bath.position.set(.3, 0, 0); float(w, .25, 1.2, .05, t); gy(w, -.55, 1.16, -.45, -.5, t); },
    },
  ],
};
