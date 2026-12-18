// Holografisk skær – KUN gyroskop. Skæret bevæger sig udelukkende når telefonen
// fysisk vippes/drejes (DeviceOrientationEvent). Ingen idle-animation, ingen mus.
// I hvile står skæret stille og er næsten usynligt.

let listeners = new Set();
let target = { x: 0, y: 0 };
let cur = { x: 0, y: 0 };
let started = false;
let running = false;

function onOrient(e) {
  if (e.gamma == null && e.beta == null) return;
  target.x = Math.max(-1, Math.min(1, (e.gamma || 0) / 32));        // venstre/højre vip
  target.y = Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 32));  // frem/tilbage vip
}

function loop() {
  cur.x += (target.x - cur.x) * 0.12;
  cur.y += (target.y - cur.y) * 0.12;
  listeners.forEach((fn) => fn(cur));
  if (listeners.size > 0) requestAnimationFrame(loop);
  else running = false;
}

function ensureLoop() {
  if (!running) { running = true; requestAnimationFrame(loop); }
}

function start() {
  if (started || typeof window === 'undefined') return;
  started = true;
  window.addEventListener('deviceorientation', onOrient, true);
}

export function subscribeTilt(fn) {
  start();
  listeners.add(fn);
  ensureLoop();
  return () => listeners.delete(fn);
}

// Kaldes fra en bruger-gestus (login-trykket) for at få sensor-adgang på iOS.
export async function requestTiltPermission() {
  try {
    const D = typeof window !== 'undefined' ? window.DeviceOrientationEvent : null;
    if (D && typeof D.requestPermission === 'function') {
      await D.requestPermission();
    }
  } catch (_) { /* ignoreres */ }
  start();
}
