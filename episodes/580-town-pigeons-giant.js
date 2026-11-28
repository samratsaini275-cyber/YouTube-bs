// Narrative 31: "In This Town… (season 6: tiny and giant animals)". Town rules built on the best-performing premise (tiny/giant animals), with Gary and the orange cat.
// Hook: the rule under 2 s; first frame shows a giant grey pigeon bobbing its head over tiny Gary.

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

function pigeon(k, parent) {
  const { mat, box, cyl, ball, cone, group } = k;
  const grey = mat('#8A93A6', { rough: .8 }), dark = mat('#5B6478', { rough: .8 });
  const p = { root: group([0, 0, 0], parent) };
  p.body = group([0, 0, 0], p.root);
  const b = ball(5, grey, [0, 8, 0], p.body); b.scale.set(1, .85, 1.35);
  for (const s of [-1, 1]) { const wg = ball(3.6, dark, [s * 3.8, 8.6, -1], p.body); wg.scale.set(.35, .7, 1.25); }
  const tl = box(4, .8, 5, dark, [0, 8.4, -7.6], p.body); tl.rotation.x = -.3;
  p.neck = group([0, 10, 4.4], p.body);
  const n = cyl(2, 2.6, 4, mat('#6E9A8C', { metal: .4, rough: .4 }), [0, 1.2, 0], p.neck, 20); n.rotation.x = .3;
  p.head = group([0, 3.8, .9], p.neck);
  ball(2.3, grey, [0, 0, 0], p.head);
  cone(.6, 1.8, mat('#3A3A3A'), [0, -.3, 2.6], p.head, 12).rotation.x = Math.PI / 2;
  ball(.5, mat('#F4F6F8'), [0, .2, 2.1], p.head).scale.set(1.2, .6, .6);
  for (const s of [-1, 1]) { const e = group([s * 1.5, .5, 1.3], p.head); ball(.55, mat('#FF8A1F'), [0, 0, 0], e); ball(.28, mat('#111111'), [s * .12, 0, .38], e); }
  p.legs = [-1.6, 1.6].map(x => { const g = group([x, 4, 1], p.root); cyl(.35, .35, 4, mat('#E2695C'), [0, -2, 0], g, 10); for (const a of [-.5, 0, .5]) { const t = box(.3, .3, 2, mat('#E2695C'), [0, -3.9, .9], g); t.rotation.y = a; } return g; });
  return p;
}
function bob(p, t, s = 1) { p.neck.position.z = 4.4 + s * 1.4 * Math.max(0, Math.sin(t * 7)); p.head.rotation.x = .25 * Math.sin(t * 7); }
function walk(p, t) { p.legs.forEach((g, i) => { g.rotation.x = .5 * Math.sin(t * 7 + i * Math.PI); }); p.body.position.y = .3 * Math.abs(Math.sin(t * 7)); }


function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(40, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.trees = group(); for (let i = 0; i < 5; i++) { const t = group([-6 + i * 3, 0, -4.5], w.trees); cyl(.15, .2, 1.4, mat('#6E4B2A'), [0, .7, 0], t, 8); ball(.9, mat('#1E8449'), [0, 1.9, 0], t); }
  w.town = group(); const cols = ['#F5CBA7', '#AED6F1', '#F9E79F', '#D2B4DE', '#A3E4D7']; for (let i = 0; i < 24; i++) { const x = -14 + (i % 8) * 4, z = -12 + Math.floor(i / 8) * 5; box(2, 1.6, 2, mat(cols[i % 5]), [x, .8, z], w.town); box(2.2, .3, 2.2, mat('#A04000'), [x, 1.75, z], w.town); }
  w.crumb = box(.12, .08, .1, mat('#E6B85C'), [0, .04, 0], k.scene);
  w.pg = pigeon(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const PG = .24;
const pgn = (w, x, y, z, ry, t, walking = false, s = PG) => { const p = w.pg; p.root.visible = true; p.root.position.set(x, y, z); p.root.rotation.set(0, ry, 0); p.root.scale.setScalar(s); p.neck.position.z = 4.4; p.head.rotation.set(0, 0, 0); p.body.position.y = 0; p.legs.forEach(g => g.rotation.x = 0); if (walking) walk(p, t); };
const beak = (w) => { w.pg.root.updateWorldMatrix(true, true); return w.pg.head.localToWorld(new w.k.THREE.Vector3(0, -.6, 3.4)); };
const headTop = (w) => { w.pg.root.updateWorldMatrix(true, true); return w.pg.head.localToWorld(new w.k.THREE.Vector3(0, 2.3, 0)); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '580',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'GIANT PIGEONS',
  year: 'IN THIS TOWN…',
  hook: ['IN THIS TOWN,', 'PIGEONS ARE GIANT'],
  title: 'In this town, pigeons are giant (Gary the ant and the cat)',
  description: 'Gary dropped a crumb. A giant pigeon took the crumb and Gary, gave him a tour of town, and dropped him on the cat. (A made-up comedy sketch.)',
  tags: ['inthistown', 'garytheant', 'pigeon', 'giant', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: giant pigeons are made up. Quiz fact: a homing pigeon has been timed at 152 km/h (94 mph) (Encyclopaedia Britannica, "Bird: Importance to humans").',
  ],
  setup,
  scenes: [
    {
      say: 'In this town, pigeons are giant.',
      show: ['floor', 'path', 'trees', 'g'], ...env,
      cam: { pos: [0, 5.4, 10.5], look: [0, 4.5, 0], fov: 50, to: { pos: [0, 5.4, 10], look: [0, 4.5, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'town', 'crumb'); w.cr.visible = false; pgn(w, .4, 0, -1.2, .4, t); bob(w.pg, t, .5); gy(w, -.8, 0, 1, .4, t); },
    },
    {
      say: 'Gary dropped a crumb.',
      show: ['floor', 'path', 'trees', 'g', 'crumb'], ...env,
      cam: { pos: [-.4, 1.6, 4], look: [0, .5, .5], fov: 44, to: { pos: [-.4, 1.6, 3.7], look: [0, .5, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'town'); w.cr.visible = false; w.pg.root.visible = false; gy(w, -.5, 0, .5, 0, t); const f = Math.min(1, p * 2); w.crumb.position.set(.3, .6 - f * .56, .5); },
    },
    {
      say: 'A pigeon took the crumb. And Gary.',
      show: ['floor', 'path', 'trees', 'g', 'crumb'], ...env,
      cam: { pos: [-1, 3.6, 9], look: [0, 2.6, 0], fov: 50, to: { pos: [-1, 3.6, 8.6], look: [0, 2.6, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'town'); w.cr.visible = false; pgn(w, .6, 0, -1.4, -.2, t); const f = Math.min(1, p * 2); w.pg.body.rotation.x = Math.sin(f * Math.PI) * .45; const B = beak(w); w.crumb.visible = f < .5; w.crumb.position.set(.3, .04, .5); if (p < .5) gy(w, -.5, 0, .5, 0, t); else { gy(w, B.x - .3, B.y - .45, B.z, 0, t); w.g.rotation.z = .3 * Math.sin(t * 10); } },
    },
    {
      say: 'It gave Gary a tour of the town.',
      show: ['floor', 'town', 'g'], sky: '#AED6F1', lightAt: [3, 14, 8], lightDist: 40,
      cam: { pos: [3, 8, 6], look: [0, 6, -1], fov: 50, to: { pos: [2, 8.4, 5.6], look: [0, 6, -1], fov: 50 } },
      update: (w, p, t) => { hide(w, 'crumb'); w.path.visible = false; w.trees.visible = false; w.cr.visible = false; pgn(w, -1 + p * 1, 4 + .2 * Math.sin(t * 6), -1, .9, t, false, .2); w.pg.legs.forEach(g => g.rotation.x = .8); const H = headTop(w); gy(w, H.x - .2, H.y - .1, H.z, .9, t); },
    },
    {
      say: 'Then it dropped him on the cat.',
      show: ['floor', 'path', 'trees', 'g'], ...env,
      cam: { pos: [0, 2.8, 6.4], look: [0, 1.4, 0], fov: 50, to: { pos: [0, 2.8, 6], look: [0, 1.4, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'town', 'crumb'); w.pg.root.visible = false; ctAt(w, .6, 0, -.4, Math.PI + .3, .4); const f = Math.min(1, p * 1.6); const land = f >= 1; w.c.eyes.forEach((e, i) => e.scale.y = land ? (i % 2 ? 2.4 : 1.6) : (i % 2 ? .3 : .2)); w.cr.updateWorldMatrix(true, true); const hp = w.c.head.getWorldPosition(new w.k.THREE.Vector3()); gy(w, hp.x - .1, hp.y + .5 + (1 - f) * 3, hp.z, 0, t); w.g.rotation.z = land ? 0 : f * 6; },
    },
    {
      say: 'Best way to see the town: by pigeon, by bus, or by balloon? Comment below.',
      quiz: { q: 'Best way to see the town?', options: ['By pigeon', 'By bus', 'By balloon'], answer: 'Fun fact: a homing pigeon has been timed flying at 152 kilometres per hour.' },
      show: ['floor', 'path', 'trees', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [2, 5.4, 10.5], look: [0, 4.5, 0], fov: 50, to: { pos: [-2, 5.4, 10.5], look: [0, 4.5, 0] } },
      update: (w, p, t) => { hide(w, 'town', 'crumb'); w.cr.visible = false; pgn(w, .4, 0, -1.2, .4, t); bob(w.pg, t, .5); gy(w, -.8, 0, 1, .4, t); },
    },
  ],
};
