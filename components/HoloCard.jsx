'use client';
import { useEffect, useRef } from 'react';
import { subscribeTilt } from '@/lib/tilt';

/* Kort med holografisk/iriserende skær, der reagerer på telefonens vinkel (gyroskop)
   eller musen. Effekten er subtil og smooth. */
export default function HoloCard({ variant = 'id', big = false, onClick, children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const unsub = subscribeTilt((t) => {
      // skærets position: 0–100 % (modsat retning, så det hælder den anden vej)
      const mx = (50 - t.x * 45).toFixed(1);
      const my = (50 - t.y * 45).toFixed(1);
      el.style.setProperty('--mx', mx + '%');
      el.style.setProperty('--my', my + '%');
      // let 3D-hældning (modsat retning)
      el.style.setProperty('--rx', (t.y * 4).toFixed(2) + 'deg');
      el.style.setProperty('--ry', (t.x * -5).toFixed(2) + 'deg');
      // skæret er usynligt i hvile og vokser KUN med vippet
      const d = Math.min(1, Math.hypot(t.x, t.y));
      el.style.setProperty('--holo-op', (d * 0.6).toFixed(2));
    });
    return unsub;
  }, []);

  const base = big ? 'bigcard bigcard--' + variant : 'ewallet ewallet--' + variant;
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag ref={ref} className={base + ' holo ' + className} onClick={onClick} type={onClick ? 'button' : undefined}>
      <span className="holo__sheen" aria-hidden="true" />
      <span className="holo__glow" aria-hidden="true" />
      {children}
    </Tag>
  );
}
