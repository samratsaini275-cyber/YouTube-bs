// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a green chameleon.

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

// A cartoon chameleon facing +x: plump body, turret eyes, curly tail, long sticky tongue; one shared skin material so it can change colour.
function chameleon(k, parent) {
  const { mat, ball, cyl, group } = k;
  const skin = mat('#58D68D', { rough: .5 });
  const c = { root: group([0, 0, 0], parent), skin };
  c.body = group([0, .45, 0], c.root);
  const b = ball(.4, skin, [0, 0, 0], c.body); b.scale.set(1.5, 1, .8);
  const crest = ball(.25, skin, [-.1, .32, 0], c.body); crest.scale.set(2, .5, .3);
  c.head = group([.6, .08, 0], c.body); const h = ball(.28, skin, [0, 0, 0], c.head); h.scale.set(1.3, 1, .9);
  for (const z of [-.18, .18]) { const tur = ball(.13, skin, [.05, .12, z], c.head); ball(.06, mat('#111111'), [.12, .14, z * 1.5], c.head); }
  c.tongue = group([.35, -.05, 0], c.head); const tg = cyl(.03, .03, 1, k.mat('#F1948A'), [.5, 0, 0], c.tongue, 6); tg.rotation.z = Math.PI / 2; k.ball(.07, k.mat('#E74C3C'), [1, 0, 0], c.tongue); c.tongue.scale.set(.01, 1, 1);
  c.tail = []; for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI * 1.6; c.tail.push(ball(.12 - i * .008, skin, [-.6 - Math.sin(a) * .25 - i * .02, -.1 - (1 - Math.cos(a)) * .2, 0], c.body)); }
  c.legs = []; for (const x of [.3, -.3]) for (const z of [-1, 1]) { const l = cyl(.06, .05, .4, skin, [x, -.3, z * .2], c.body, 6); c.legs.push(l); }
  return c;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#D6C3A5', 0);
  w.wall = group(); box(40, 20, .5, mat('#FAE5D3'), [0, 10, -3], w.wall);
  w.couch = group(); box(3, .7, 1.2, mat('#2E86C1'), [0, .35, 0], w.couch); box(3, 1, .3, mat('#2E86C1'), [0, .9, -.45], w.couch); for (const x of [-1.5, 1.5]) box(.3, .9, 1.2, mat('#2874A6'), [x, .45, 0], w.couch);
  w.fly = group(); const fb = ball(.07, mat('#2C3E50'), [0, 0, 0], w.fly); for (const z of [-1, 1]) { const wg = ball(.06, mat('#D6EAF8', { opacity: .6 }), [0, .04, z * .07], w.fly); wg.scale.set(1, .3, 1.5); }
  w.ch = chameleon(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const CH = .7;
const GREEN = [.345, .839, .553], BLUE = [.18, .525, .757], ORANGE = [.949, .627, .29];
const tint = (w, a, b, f) => w.ch.skin.color.setRGB(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
const chm = (w, x, y, z, ry, t, s = CH) => { const c = w.ch; c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); c.root.scale.setScalar(s); c.tongue.scale.set(.01, 1, 1); c.head.rotation.set(0, 0, .05 * Math.sin(t * 2)); };
const env = { sky: '#FAE5D3', lightAt: [2, 6, 6], lightDist: 20 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '594',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET CHAMELEON',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET CHAMELEON.'],
  title: 'Gary the ant got a pet chameleon',
  description: 'At hide and seek it turns the colour of the couch. At snack time its tongue reaches across the room. Then it climbs onto the cat and turns orange. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'chameleon', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: chameleons can launch their tongues at great speed to a distance of more than twice their body length (Encyclopaedia Britannica, "Chameleon"; Britannica Students, "Chameleon").',
  ],
  setup,
  scenes: [
    {
      say: 'Meet Gary\'s pet chameleon.',
      show: ['floor', 'wall', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'couch', 'fly'); w.cr.visible = false; tint(w, GREEN, GREEN, 0); gy(w, -.9, 0, .4, -.2, t); chm(w, .8, 0, .6, Math.PI + .6, t); },
    },
    {
      say: 'Hide and seek? It turns the color of the couch.',
      show: ['floor', 'wall', 'g', 'couch'], ...env,
      cam: { pos: [0, 2, 4.6], look: [0, .9, 0], fov: 44, to: { pos: [0, 2, 4.2], look: [0, .9, 0], fov: 42 } },
      update: (w, p, t) => { hide(w, 'fly'); w.cr.visible = false; w.couch.position.set(0, 0, -.6); tint(w, GREEN, BLUE, Math.min(1, Math.max(0, (p - .3) * 2))); chm(w, .3, .7, -.4, Math.PI + .2, t, .5); gy(w, -1.6, 0, .9, .3 * Math.sin(t * 1.5), t); },
    },
    {
      say: 'Snack time? Its tongue reaches across the room.',
      show: ['floor', 'wall', 'g', 'fly'], ...env,
      cam: { pos: [.4, 1.7, 5.2], look: [.4, .7, 0], fov: 48, to: { pos: [.4, 1.7, 4.8], look: [.4, .7, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'couch'); w.cr.visible = false; tint(w, GREEN, GREEN, 0); chm(w, -.5, 0, .3, -.15, t); const f = p < .4 ? 0 : p < .6 ? (p - .4) * 5 : Math.max(0, 1 - (p - .6) * 4); w.ch.tongue.scale.set(Math.max(.01, f * 2.6), 1, 1); w.fly.visible = p < .55; w.fly.position.set(1.3 + .1 * Math.sin(t * 9), .55 + .1 * Math.cos(t * 7), 0); gy(w, -1.8, 0, 1, .3, t); },
    },
    {
      say: 'Then it climbed onto the cat. Now it\'s orange too.',
      show: ['floor', 'wall', 'g'], ...env,
      cam: { pos: [.2, 2.4, 6], look: [.2, 1.3, 0], fov: 48, to: { pos: [.2, 2.4, 5.6], look: [.2, 1.3, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'couch', 'fly'); ctAt(w, .4, 0, -.4, Math.PI + .3, .45); w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const b = w.c.body.getWorldPosition(new T.Vector3()); const f = Math.min(1, p * 1.6); chm(w, b.x - 1 + f * .9, (b.y + .55) * f, b.z + .3, Math.PI + .3, t, .45); tint(w, GREEN, ORANGE, Math.min(1, Math.max(0, (p - .5) * 2.5))); w.c.eyes.forEach((e, i) => e.scale.y = p > .6 ? (i % 2 ? 2 : 1.4) : (i % 2 ? 1.6 : 1)); gy(w, -1.6, 0, .9, .3, t); },
    },
    {
      say: 'Best name for a pet chameleon: Rainbow, Sneaky, or Camo? Comment below.',
      quiz: { q: 'Best name for a pet chameleon?', options: ['Rainbow', 'Sneaky', 'Camo'], answer: 'Fun fact: a chameleon can shoot its tongue more than twice its body length.' },
      show: ['floor', 'wall', 'g'], sky: '#FAE5D3', lightAt: [2, 6, 6], lightDist: 20,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'couch', 'fly'); w.cr.visible = false; tint(w, GREEN, GREEN, 0); gy(w, -.9, 0, .4, -.2, t); chm(w, .8, 0, .6, Math.PI + .6, t); },
    },
  ],
};
