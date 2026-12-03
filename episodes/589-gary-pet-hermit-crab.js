// Narrative 32: "Gary's Big World (season 5: Gary's pets)". Each episode Gary the ant gets one animal pet; 237 sleepover format, orange cat twist.
// Hook: under 2 s; first frame shows Gary on a beach with a hermit crab wearing a thimble as its shell.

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

// A small orange hermit crab facing +x: eyestalks, two claws, little legs; it wears a swappable "shell".
function crab(k, parent) {
  const { mat, ball, cyl, box, group } = k;
  const or = mat('#E67E22', { rough: .6 }), dk = mat('#BA4A00');
  const c = { root: group([0, 0, 0], parent) };
  c.body = group([0, .35, 0], c.root);
  const b = ball(.35, or, [.15, 0, 0], c.body); b.scale.set(1, .8, 1.1);
  for (const z of [-.12, .12]) { cyl(.03, .03, .3, dk, [.35, .2, z], c.body, 6); ball(.08, mat('#FFFFFF'), [.37, .38, z], c.body); ball(.04, mat('#111111'), [.43, .39, z], c.body); }
  c.claws = [-1, 1].map(z => { const g = group([.45, -.05, z * .3], c.body); const cl = ball(.16, dk, [.1, 0, 0], g); cl.scale.set(1.4, .8, .9); g.userData.z = z; return g; });
  c.legs = []; for (const z of [-1, 1]) for (let i = 0; i < 3; i++) { const l = cyl(.03, .03, .4, dk, [.05 - i * .15, -.25, z * .35], c.body, 5); l.rotation.x = z * .7; c.legs.push(l); }
  c.shells = {};
  c.shells.thimble = group([-.25, .1, 0], c.body); cyl(.32, .36, .55, mat('#BDC3C7', { metal: .6, rough: .3 }), [0, 0, 0], c.shells.thimble, 18).rotation.z = Math.PI / 2;
  c.shells.cup = group([-.3, .15, 0], c.body); const cu = cyl(.5, .38, .6, mat('#FDFEFE', { rough: .3 }), [0, 0, 0], c.shells.cup, 20); cu.rotation.z = Math.PI / 2; const hd = box(.12, .3, .06, mat('#FDFEFE'), [0, .45, 0], c.shells.cup);
  c.shells.house = group([-.4, .55, 0], c.body); box(1.2, 1, 1, mat('#F5CBA7'), [0, 0, 0], c.shells.house); box(1.35, .15, 1.15, mat('#A04000'), [0, .58, 0], c.shells.house); box(.3, .45, .02, mat('#6E2C00'), [.2, -.25, .51], c.shells.house); box(.25, .25, .02, mat('#AED6F1'), [-.3, .1, .51], c.shells.house);
  return c;
}

function setup(k) {
  const { mat, box, cyl, cone, ball, group } = k;
  const w = { k };
  w.floor = k.ground('#F5DEB3', 0);
  w.sea = box(40, .02, 14, mat('#5DADE2', { rough: .2 }), [0, .01, -9], k.scene); w.sea.castShadow = false;
  w.gh = group(); box(1.2, 1, 1, mat('#F5CBA7'), [0, .5, 0], w.gh); box(1.35, .15, 1.15, mat('#A04000'), [0, 1.08, 0], w.gh); box(.3, .45, .02, mat('#6E2C00'), [.2, .25, .51], w.gh);
  w.cb = crab(k, k.scene);
  w.g = gary(k, k.scene, 1.3, '#FFC21F');
  w.c = cat(k, k.scene); w.cr = w.c.root;
  return w;
}

const gy = (w, x, y, z, ry, t, move = false) => { w.g.visible = true; w.g.position.set(x, y, z); w.g.rotation.set(0, ry, 0); w.g.scale.setScalar(1.3); if (move) scurry(w.g, t, 14); else w.g.userData.legs.forEach(l => l.rotation.x = 0); };
const ctAt = (w, x, y, z, ry, s) => { w.cr.position.set(x, y, z); w.cr.rotation.set(0, ry, 0); w.cr.scale.setScalar(s); w.cr.visible = true; w.c.head.rotation.set(0, 0, 0); w.c.body.scale.set(1.4, 1, 1); w.c.paw.position.set(.8, .5, .9); w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.6 : 1); };
const CB = .9;
const crb = (w, x, z, ry, shell, t, walk = false, s = CB) => { const c = w.cb; c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.set(0, ry, 0); c.root.scale.setScalar(s); Object.entries(c.shells).forEach(([n, g]) => g.visible = n === shell); c.claws.forEach(g => g.rotation.y = g.userData.z * .3 * Math.sin(t * 5)); c.legs.forEach((l, i) => l.rotation.z = walk ? .4 * Math.sin(t * 16 + i) : 0); c.body.position.y = .35 + (walk ? .03 * Math.sin(t * 16) : 0); };
const env = { sky: '#87CEEB', lightAt: [3, 10, 8], lightDist: 30 };
const hide = (w, ...n) => n.forEach(k => w[k].visible = false);

export default {
  id: '589',
  style: '3d',
  voice: 'v3',
  pitch: 1.5,
  case: 'PET HERMIT CRAB',
  year: 'GARY\'S BIG WORLD',
  hook: ['GARY THE ANT', 'GOT A PET HERMIT CRAB.'],
  title: 'Gary the ant got a pet hermit crab',
  description: 'It needed a new shell, so it took Gary\'s thimble. Then a teacup. Then Gary\'s whole house. Then the cat wanted to live there too. (A made-up comedy sketch.)',
  tags: ['gary', 'ant', 'hermitcrab', 'crab', 'pet', 'cat', 'funny', 'shorts'],
  sources: [
    'Comedy sketch: Gary and his pet are made up. Quiz fact: as a hermit crab grows and becomes too large for its shell, it must find and move into a larger one (Encyclopaedia Britannica, "Hermit crab").',
  ],
  setup,
  scenes: [
    {
      say: 'Look! Gary got a pet hermit crab.',
      show: ['floor', 'sea', 'g'], ...env,
      cam: { pos: [0, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [0, 2.3, 5], look: [0, 1.3, .5], fov: 42 } },
      update: (w, p, t) => { hide(w, 'gh'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); crb(w, .8, .6, Math.PI + .7, 'thimble', t); },
    },
    {
      say: 'It needed a new shell. It took Gary\'s thimble.',
      show: ['floor', 'sea', 'g'], ...env,
      cam: { pos: [0, 1.8, 4.4], look: [0, .7, .4], fov: 44, to: { pos: [0, 1.8, 4], look: [0, .7, .4], fov: 42 } },
      update: (w, p, t) => { hide(w, 'gh'); w.cr.visible = false; gy(w, -1, 0, .6, .3, t); w.g.rotation.z = .1 * Math.sin(t * 4); crb(w, .5, .4, Math.PI + .9, 'thimble', t, true); },
    },
    {
      say: 'Then a teacup.',
      show: ['floor', 'sea', 'g'], ...env,
      cam: { pos: [0, 1.9, 4.6], look: [0, .8, .4], fov: 44, to: { pos: [0, 1.9, 4.2], look: [0, .8, .4], fov: 42 } },
      update: (w, p, t) => { hide(w, 'gh'); w.cr.visible = false; gy(w, -1.1, 0, .6, .3, t); crb(w, .5, .4, Math.PI + .9, 'cup', t, true); },
    },
    {
      say: 'Then Gary\'s whole house.',
      show: ['floor', 'sea', 'g'], ...env,
      cam: { pos: [0, 2.4, 5.6], look: [0, 1.1, .2], fov: 46, to: { pos: [0, 2.4, 5.2], look: [0, 1.1, .2], fov: 44 } },
      update: (w, p, t) => { hide(w, 'gh'); w.cr.visible = false; gy(w, -1.2, 0, .8, .4, t); w.g.position.y = Math.abs(Math.sin(t * 8)) * .06; crb(w, .4 + p * .6, 0, Math.PI + 1.2, 'house', t, true); },
    },
    {
      say: 'Then the cat wanted to live there too.',
      show: ['floor', 'sea', 'g'], ...env,
      cam: { pos: [.2, 2.6, 6.4], look: [.2, 1.3, 0], fov: 50, to: { pos: [.2, 2.6, 6], look: [.2, 1.3, 0], fov: 48 } },
      update: (w, p, t) => { hide(w, 'gh'); crb(w, .3, -.2, Math.PI + 1.2, 'house', t); const f = Math.min(1, p * 1.5); ctAt(w, 2.4 - f * 1.4, 0, .3, Math.PI, .35); w.c.head.rotation.z = -.2; w.c.eyes.forEach((e, i) => e.scale.y = i % 2 ? 1.2 : .9); w.cb.claws.forEach(g => g.rotation.y = g.userData.z * .6 * Math.sin(t * 10)); gy(w, -1.4, 0, 1, .3, t); },
    },
    {
      say: 'Best new shell: a teacup, a boot, or a mailbox? Comment below.',
      quiz: { q: 'Best new shell for a hermit crab?', options: ['A teacup', 'A boot', 'A mailbox'], answer: 'Fun fact: hermit crabs move into bigger shells as they grow.' },
      show: ['floor', 'sea', 'g'], sky: '#5DADE2', lightAt: [3, 10, 8], lightDist: 30,
      cam: { pos: [1.2, 2.3, 5.4], look: [0, 1.3, .5], fov: 44, to: { pos: [-1.2, 2.3, 5.4], look: [0, 1.3, .5] } },
      update: (w, p, t) => { hide(w, 'gh'); w.cr.visible = false; gy(w, -.9, 0, .4, -.2, t); crb(w, .8, .6, Math.PI + .7, 'cup', t); },
    },
  ],
};
