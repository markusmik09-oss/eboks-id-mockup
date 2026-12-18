'use client';
import { useState } from 'react';

/* Velkomst-/login-skærm som i den rigtige app: eBoks.dk-logo øverst til venstre,
   et profilkort med "Tobias Bendix" + avatar, og sidepunkter. Et tryk på kortet
   logger ind (udløser Face ID via WebAuthn hos forælderen). */
export default function Welcome({ onLogin }) {
  const [busy, setBusy] = useState(false);
  const go = async () => { if (busy) return; setBusy(true); await onLogin(); setBusy(false); };

  return (
    <div className="welcome">
      <div className="welcome__logo"><span className="elogo__box">e</span><span className="elogo__txt">Boks.dk</span></div>

      <div className="welcome__center">
        <button className="profilecard" onClick={go} aria-label="Log ind som Tobias Bendix">
          <span className="profilecard__close" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22"><path fill="#8e8e93" d="m15.5 9.5-1-1L12 11l-2.5-2.5-1 1L11 12l-2.5 2.5 1 1L12 13l2.5 2.5 1-1L13 12z" /></svg>
          </span>
          <span className="profilecard__avatar">
            <svg viewBox="0 0 24 24" width="30" height="30"><path fill="#c7c7cc" d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3 0-7 1.5-7 4.5V20h14v-1.5c0-3-4-4.5-7-4.5Z" /></svg>
          </span>
          <span className="profilecard__name">Tobias Bendix</span>
        </button>
        <div className="welcome__dots"><span className="dot is-active" /><span className="dot" /></div>
      </div>
    </div>
  );
}
