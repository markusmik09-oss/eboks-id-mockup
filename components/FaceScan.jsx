'use client';

/* Ren Face ID-scanner-animation (ingen biometri her – den rigtige godkendelse sker
   via WebAuthn i login-trykket). Vises som overgang mens der logges ind. */
export default function FaceScan({ done }) {
  return (
    <div className={'faceid ' + (done ? 'faceid--done' : 'faceid--scanning')}>
      <div className="faceid__logo"><span className="logo__box">e</span><span>Boks</span></div>
      <div className="faceid__frame">
        <span className="faceid__corner tl" /><span className="faceid__corner tr" />
        <span className="faceid__corner bl" /><span className="faceid__corner br" />
        <svg className="faceid__face" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="44" cy="50" r="5" className="fp" />
          <circle cx="76" cy="50" r="5" className="fp" />
          <path d="M60 52 L60 70" className="fl" />
          <path d="M46 84 Q60 94 74 84" className="fl" />
          <path d="M40 38 Q60 30 80 38" className="fl" />
        </svg>
        <span className="faceid__scanline" />
        <svg className="faceid__check" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M12 25l8 8 16-18" fill="none" stroke="#30d158" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="faceid__text">{done ? 'Godkendt' : 'Ansigtsgodkendelse …'}</p>
    </div>
  );
}
