// Global tilt-kilde til den holografiske skær-effekt.
// Bruger telefonens gyroskop (DeviceOrientationEvent) hvis muligt,
// ellers musen på desktop, ellers en blid idle-bevægelse.
// Værdier: x,y i ca. [-1, 1]. Opdateres smooth (lerp) hver frame.

let listeners = new Set();
let target = { x: 0, y: 0 };
let cur = { x: 0, y: 0 };
let started = false;
let interacted = false;
let lastInput = 0;

function onOrient(e) {
  if (e.gamma == null && e.beta == null) return;
  const gx = Math.max(-1, Math.min(1, (e.gamma || 0) / 35));        // venstre/højre
  const by = Math.max(-1, Math.min(1, ((e.beta || 0) - 40) / 35));   // frem/tilbage
  target.x = gx; target.y = by;
  interacted = true; lastInput = performance.now();
}

function onPointer(e) {
  target.x = (e.clientX / window.innerWidth) * 2 - 1;
  target.y = (e.clientY / window.innerHeight) * 2 - 1;
  interacted = true; lastInput = performance.now();
}

function loop() {
  const t = performance.now();
  if (!interacted || t - lastInput > 2600) {
    // blid idle-drift, så skæret "lever" uden input
    target.x = Math.sin(t / 2200) * 0.35;
    target.y = Math.cos(t / 3000) * 0.22;
  }
  cur.x += (target.x - cur.x) * 0.08;
  cur.y += (target.y - cur.y) * 0.08;
  listeners.forEach((fn) => fn(cur));
  requestAnimationFrame(loop);
}

function start() {
  if (started || typeof window === 'undefined') return;
  started = true;
  window.addEventListener('deviceorientation', onOrient, true);
  window.addEventListener('pointermove', onPointer, { passive: true });
  requestAnimationFrame(loop);
}

export function subscribeTilt(fn) {
  start();
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Skal kaldes fra en bruger-gestus (fx Face ID-tryk) for at få lov på iOS.
export async function requestTiltPermission() {
  try {
    const D = typeof window !== 'undefined' ? window.DeviceOrientationEvent : null;
    if (D && typeof D.requestPermission === 'function') {
      await D.requestPermission();
    }
  } catch (_) { /* ignoreres – falder tilbage til mus/idle */ }
  start();
}
