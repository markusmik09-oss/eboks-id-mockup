'use client';
import { useMemo } from 'react';

/* Dekorativ "QR-kode" – med vilje IKKE en gyldig QR-kode og kan ikke skannes. */
function prng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

export default function DecorativeQR({ seed = 1337, modules = 29, size = 230 }) {
  const rects = useMemo(() => {
    const n = modules;
    const rnd = prng(seed);
    const unit = 100 / n;
    const out = [];
    const inBox = (r, c, br, bc) => r >= br && r < br + 7 && c >= bc && c < bc + 7;
    const finderZone = (r, c) => inBox(r, c, 0, 0) || inBox(r, c, 0, n - 7) || inBox(r, c, n - 7, 0);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (finderZone(r, c)) continue;
        if (rnd() > 0.52) out.push({ x: c * unit, y: r * unit, s: unit });
      }
    }
    const finder = (br, bc) => {
      out.push({ x: bc * unit, y: br * unit, s: unit, w: 7, h: 7, f: '#000' });
      out.push({ x: (bc + 1) * unit, y: (br + 1) * unit, s: unit, w: 5, h: 5, f: '#fff' });
      out.push({ x: (bc + 2) * unit, y: (br + 2) * unit, s: unit, w: 3, h: 3, f: '#000' });
    };
    finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
    return out;
  }, [seed, modules]);

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} shapeRendering="crispEdges"
         role="img" aria-label="Dekorativ QR-kode (kan ikke skannes)">
      <rect x="0" y="0" width="100" height="100" fill="#fff" />
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={(r.w || 1) * r.s} height={(r.h || 1) * r.s} fill={r.f || '#000'} />
      ))}
    </svg>
  );
}
