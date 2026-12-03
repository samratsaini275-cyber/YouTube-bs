// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary with a twig-like stick insect.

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

// A brown stick insect facing +x: a long thin twig body, tiny head with eyes, six long thin legs, antennae.
function stickbug(k, parent) {
  const { mat, ball, cyl, group } = k;
  const br = mat('#8D6E4A', { rough: .9 });
  const s = { root: group([0, 0, 0], parent) };
  s.body = group([0, .35, 0], s.root);
  const b = cyl(.06, .05, 2, br, [-.4, 0, 0], s.body, 6); b.rotation.z = Math.PI / 2;
  s.head = group([.65, .02, 0], s.body); ball(.09, br, [0, 0, 0], s.head); for (const z of [-.05, .05]) { ball(.04, mat('#FFFFFF'), [.06, .04, z], s.head); ball(.02, mat('#111111'), [.08, .04, z], s.head); seg(k, [.05, .05, z], [.6, .3, z * 6], br, s.head, .01); }
  s.legs = []; for (const x of [.3, -.3, -.8]) for (const z of [-1, 1]) { const g = group([x, 0, 0], s.body); seg(k, [0, 0, 0], [.15, .2, z * .35], br, g, .018); seg(k, [.15, .2, z * .35], [.25, -.35, z * .55], br, g, .015); g.userData.z = z; s.legs.push(g); }
  return s;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#7DBE5A', 0);
  w.path = box(30, .02, 1.6, mat('#D8C9A8'), [0, .01, .6], k.scene); w.path.castShadow = false;
  w.grass = group(); for (let i = 0; i < 40; i++) cone(.05, .6 + (i % 3) * .2, mat(i % 2 ? '#58D68D' : '#27AE60'), [-5 + (i % 20) * .5, .3, -1.6 - Math.floor(i / 20) * .5], w.grass, 4);
  w.twigs = group(); const tb = mat('#8D6E4A', { rough: .9 }); for (let i = 0; i < 9; i++) { const t = cyl(.05, .04, 1.6 + (i % 3) * .3, tb, [(i % 3 - 1) * .25, .06 + Math.floor(i / 3) * .08, (i % 4 - 1.5) * .2], w.twigs, 6); t.rotation.z = Math.PI / 2; t.rotation.y = (i - 4) * .25; }
  w.sb = stickbug(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const SB = .8;
const stk = (w, x, y, z, ry, t, walk = false, s = SB) => { const sb = w.sb; sb.root.visible = true; sb.root.position.set(x, y, z); sb.root.rotation.set(0, ry, 0); sb.root.scale.setScalar(s); sb.body.rotation.set(0, 0, 0); sb.legs.forEach((g, i) => g.rotation.y = walk ? .25 * Math.sin(t * 6 + i) : 0); sb.head.rotation.z = .1 * Math.sin(t * 2); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '593',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET STICK INSECT',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET STICK INSECT.'],
  title: 'Gary the ant got a pet stick insect',
  description: 'It always wins hide and seek. Fetch goes wrong when Gary throws the wrong stick. Then the cat uses it as a back scratcher. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'stickinsect', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: walking sticks (stick insects) are slow-moving insects that resemble twigs as a protective device, and some tropical species are more than 30 cm (11.8 inches) long (Encyclopaedia Britannica, "Walking stick").',
  ],
  setup,
  scenes: [
    {
      say: 'Look at Gary\'s new pet stick insect.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'twigs'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); stk(w, .9, 0, .7, Math.PI + .7, t); },
    },
    {
      say: 'Hide and seek? It always wins.',
      show: ['floor', 'path', 'grass', 'g', 'twigs'], ...env,
      cam: { pos: [0, 1.9, 4.2], look: [.3, .5, .3], fov: 44, to: { pos: [0, 1.9, 3.9], look: [.3, .5, .3], fov: 42 } },
      update: (w, p, t) => { w.cr.visible = false; w.twigs.position.set(.5, 0, .2); stk(w, .45, .07, .25, .25, t, false, .75); gy(w, -1.1, 0, .7, .3 * Math.sin(t * 1.5), t); },
    },
    {
      say: 'Fetch? Oops. Wrong stick.',
      show: ['floor', 'path', 'grass', 'g', 'twigs'], ...env,
      cam: { pos: [0, 2.4, 5.4], look: [.4, 1.2, 0], fov: 46, to: { pos: [0, 2.4, 5], look: [.6, 1.2, 0], fov: 44 } },
      update: (w, p, t) => { w.cr.visible = false; w.twigs.position.set(-.6, 0, -.8); gy(w, -1, 0, .6, 0, t); const f = Math.min(1, Math.max(0, (p - .2) * 1.5)); stk(w, -.7 + f * 2.8, .3 + Math.sin(f * Math.PI) * 1.8, .6, 0, t, false, .7); w.sb.body.rotation.z = f * 8; w.sb.head.scale.setScalar(1 + f * .3); },
    },
    {
      say: 'Then the cat used it as a back scratcher.',
      show: ['floor', 'path', 'grass', 'g'], ...env,
      cam: { pos: [.2, 2.4, 6], look: [.2, 1.3, 0], fov: 48, to: { pos: [.2, 2.4, 5.6], look: [.2, 1.3, 0], fov: 46 } },
      update: (w, p, t) => { hide(w, 'twigs'); ctAt(w, .4, 0, -.4, Math.PI + .3, .45); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? .3 : .2); w.c.head.rotation.z = .2; w.cr.updateWorldMatrix(true, true); const T = w.k.THREE; const b = w.c.body.getWorldPosition(new T.Vector3()); stk(w, b.x - .2, b.y + .55 + .1 * Math.sin(t * 10), b.z + .2, .3 + .3 * Math.sin(t * 10), t, false, .7); w.sb.body.rotation.z = .6; gy(w, -1.6, 0, .9, .3, t); w.g.rotation.z = .1 * Math.sin(t * 5); },
    },
    {
      say: 'Best name for a pet stick insect: Twiggy, Sticky, or Mister Branch? Comment below.',
      quiz: { q: 'Best name for a pet stick insect?', options: ['Twiggy', 'Sticky', 'Mister Branch'], answer: 'Fun fact: some tropical stick insects are more than 30 centimetres long.' },
      show: ['floor', 'path', 'grass', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'twigs'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); stk(w, .9, 0, .7, Math.PI + .7, t); },
    },
  ],
};
