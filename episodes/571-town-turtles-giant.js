// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a giant turtle on the road with tiny Gary in front.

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

function turtle(k, parent) {
  const { mat, ball, cyl, group } = k;
  const shellM = mat('#5A8A3A', { rough: .6 }), plate = mat('#7AAA4A', { rough: .6 }), skin = mat('#A8C878', { rough: .7 });
  const g = { root: group([0, 0, 0], parent) };
  const sh = k.mesh(new k.THREE.SphereGeometry(1.6, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), shellM, [0, .55, 0], g.root); sh.scale.set(1.2, .9, 1);
  cyl(1.95, 1.95, .2, mat('#C8B060'), [0, .55, 0], g.root, 28).scale.set(1, 1, .84);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const p = ball(.38, plate, [Math.cos(a) * 1.05, 1.45 - (i === 0 ? 0 : 0), Math.sin(a) * .85], g.root); p.scale.set(1, .25, 1); p.position.y = .55 + Math.sqrt(Math.max(0, 1 - ((Math.cos(a) * 1.05) / 1.92) ** 2 - ((Math.sin(a) * .85) / 1.6) ** 2)) * 1.44; } const top = ball(.45, plate, [0, 1.98, 0], g.root); top.scale.set(1, .25, 1);
  g.neck = group([1.9, .7, 0], g.root); const nk = cyl(.3, .35, .8, skin, [.35, 0, 0], g.neck, 10); nk.rotation.z = Math.PI / 2;
  g.head = group([.9, .15, 0], g.neck); ball(.5, skin, [0, 0, 0], g.head); for (const z of [-1, 1]) { ball(.13, mat('#FFFFFF'), [.3, .18, z * .25], g.head); ball(.07, mat('#111111'), [.4, .19, z * .27], g.head); } g.mouth = cyl(.01, .01, .5, mat('#3A4A2A'), [.45, -.12, 0], g.head, 4); g.mouth.rotation.x = Math.PI / 2;
  g.legs = []; for (const x of [-1.2, 1.2]) for (const z of [-1, 1]) { const l = group([x, .4, z * 1.2], g.root); const lg = ball(.4, skin, [0, -.15, 0], l); lg.scale.set(1, 1.1, 1); g.legs.push(l); }
  ball(.25, skin, [-2, .55, 0], g.root).scale.set(1.6, .6, .8);
  return g;
}
const plod = (g, t, sp = 3) => g.legs.forEach((l, i) => { l.position.y = .4 + .15 * Math.max(0, Math.sin(t * sp + (i === 0 || i === 3 ? 0 : Math.PI))); l.rotation.z = .15 * Math.sin(t * sp + i); });

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.road = box(40, .02, 3, mat('#7F8C8D'), [0, .01, .2], k.scene); w.road.castShadow = false;
  w.lines = group(); for (let i = 0; i < 14; i++) { const l = box(.9, .025, .12, mat('#F7DC6F'), [-13 + i * 2, .02, .2], w.lines); l.castShadow = false; }
  w.trees = group(); for (let i = 0; i < 9; i++) { const tr = group([-12 + i * 3, 0, -4], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], tr, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], tr); }
  w.stop = group(); cyl(.06, .06, 2.4, mat('#7F8C8D'), [0, 1.2, 0], w.stop, 8); box(.9, .5, .05, mat('#2E86C1'), [0, 2.3, 0], w.stop); box(.6, .1, .06, mat('#FDFEFE'), [0, 2.3, .01], w.stop);
  w.cal = group(); box(1.4, 1.6, .06, mat('#FDFEFE'), [0, 0, 0], w.cal); box(1.4, .4, .07, mat('#E74C3C'), [0, .6, 0], w.cal); for (let i = 0; i < 12; i++) box(.18, .14, .08, mat(i === 8 ? '#E74C3C' : '#BDC3C7'), [-.45 + (i % 4) * .3, .2 - Math.floor(i / 4) * .3, 0], w.cal);
  w.tt = turtle(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const tp = (w, x, z, ry, t, walk = false, s = 1) => { const g = w.tt; g.root.visible = true; g.root.position.set(x, 0, z); g.root.rotation.set(0, ry, 0); g.root.scale.setScalar(s); if (walk) plod(g, t, 2.5); else g.legs.forEach(l => { l.position.y = .4; l.rotation.z = 0; }); g.neck.rotation.z = .1 * Math.sin(t * 1.5); };
// Gary stands on top of the shell (shell top about 2 units up at scale 1).
const onShell = (w, t) => { w.tt.root.updateWorldMatrix(true, true); const T = w.k.THREE; const p = w.tt.root.localToWorld(new T.Vector3(0, 2.05, 0)); gy(w, p.x - .3, p.y, p.z + .2, w.tt.root.rotation.y, t); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '571',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'GIANT TURTLES',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'TURTLES ARE GIANT'],
  title: 'In this town, turtles are giant (Gary the ant and the cat)',
  description: 'Gary took the turtle bus. It was very, very slow. The cat walked faster. Gary got there next Tuesday. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'turtle', 'giant', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: giant turtle buses are made up. Quiz fact: tortoises can live for more than 60 years, and some Aldabra giant tortoises have lived for over 100 years (Encyclopaedia Britannica, "How Long Do Tortoises Live?" and "Aldabra giant tortoise").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, turtles are giant.',
      show: ['floor', 'road', 'lines', 'trees', 'g'], ...env,
      cam: { pos: [1, 3.4, 10], look: [0, 1.3, 0], fov: 50, to: { pos: [1, 3.4, 9.5], look: [0, 1.3, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'stop', 'cal'); w.cr.visible = false; tp(w, -.7, -.8, -Math.PI / 2 + .25, t, false, 1.2); gy(w, 1.5, 0, 1, 2.8, t); },
    },
    {
      say: 'Gary took the turtle bus.',
      show: ['floor', 'road', 'lines', 'trees', 'g', 'stop'], ...env,
      cam: { pos: [0, 4.6, 10], look: [0, 2.6, 0], fov: 50, to: { pos: [0, 4.6, 9.5], look: [0, 2.6, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'cal'); w.cr.visible = false; w.stop.position.set(-2.2, 0, 1.8); tp(w, -.9 + p * .5, .2, -.8, t, true); onShell(w, t); },
    },
    {
      say: 'It was very, very slow.',
      show: ['floor', 'road', 'lines', 'trees', 'g'], ...env,
      cam: { pos: [-1, 3, 7], look: [0, 2, 0], fov: 50, to: { pos: [-1, 3, 6.8], look: [0, 2, 0], fov: 50 } },
      update: (w, p, t) => { hide(w, 'stop', 'cal'); w.cr.visible = false; tp(w, -.6 + p * .2, .2, -.7, t, true); onShell(w, t); w.g.rotation.z = .05 * Math.sin(t * 2); },
    },
    {
      say: 'The cat walked faster.',
      show: ['floor', 'road', 'lines', 'trees', 'g'], ...env,
      cam: { pos: [0, 3.6, 9.5], look: [.4, 1.8, 0], fov: 50, to: { pos: [0, 3.6, 9.2], look: [.4, 1.8, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'stop', 'cal'); tp(w, -.6 + p * .1, -.4, -.7, t, true); onShell(w, t); ctAt(w, -2.2 + p * 5, Math.abs(Math.sin(t * 6)) * .06, 1.6, 0, .32); w.c.head.rotation.y = .4; },
    },
    {
      say: 'Gary got there next Tuesday.',
      show: ['floor', 'road', 'lines', 'trees', 'g', 'cal'], ...env,
      cam: { pos: [0, 3.4, 8.5], look: [0, 2.2, 0], fov: 50, to: { pos: [0, 3.4, 8.1], look: [0, 2.2, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'stop'); w.cr.visible = false; w.cal.position.set(1.6, 2.6, -1.6); w.cal.rotation.y = -.3; tp(w, -.9, .2, -.7, t); onShell(w, t); w.g.position.y += Math.abs(Math.sin(t * 8)) * .15; },
    },
    {
      say: 'Slowest ride in town: a turtle, a snail, or a sloth? Comment below.',
      quiz: { q: 'Slowest ride in town?', options: ['A turtle', 'A snail', 'A sloth'], answer: 'Fun fact: some giant tortoises have lived for more than 100 years.' },
      show: ['floor', 'road', 'lines', 'trees', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [2.4, 3.4, 10], look: [0, 1.3, 0], fov: 50, to: { pos: [-1.6, 3.4, 10], look: [0, 1.3, 0] } },
      update: (w, p, t) => { hide(w, 'stop', 'cal'); w.cr.visible = false; tp(w, -.7, -.8, -Math.PI / 2 + .25, t, false, 1.2); gy(w, 1.5, 0, 1, 2.8, t); },
    },
  ],
};
