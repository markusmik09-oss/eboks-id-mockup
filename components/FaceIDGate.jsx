'use client';
import { useState, useEffect, useRef } from 'react';
import { requestTiltPermission } from '@/lib/tilt';

/* Face ID-login. Forsøger at bruge telefonens RIGTIGE biometri via Web Authentication
   API (WebAuthn / navigator.credentials). Lykkes det (Face ID / Touch ID), logges der ind.
   Kan det ikke (ikke understøttet, kræver et tryk, eller brugeren afviser), falder den
   tilbage til en scanner-animation. Intet biometrisk data forlader enheden. */
export default function FaceIDGate({ onDone }) {
  const [phase, setPhase] = useState('prompting'); // prompting | idle | scanning | done
  const busy = useRef(false);
  const finished = useRef(false);

  function webauthnSupported() {
    return typeof window !== 'undefined' && window.PublicKeyCredential && navigator.credentials && window.isSecureContext;
  }

  async function tryWebAuthn() {
    if (!webauthnSupported()) return false;
    try {
      const challenge = new Uint8Array(32); crypto.getRandomValues(challenge);
      const userId = new Uint8Array(16); crypto.getRandomValues(userId);
      await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: 'e-Boks Mockup' },
          user: { id: userId, name: 'demo@eboks-mockup.local', displayName: 'Demo' },
          pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
          authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
          timeout: 60000,
          attestation: 'none',
        },
      });
      return true;
    } catch (_) {
      return false; // afvist, timeout, eller kræver bruger-gestus
    }
  }

  function success() {
    if (finished.current) return;
    finished.current = true;
    setPhase('done');
    setTimeout(() => onDone && onDone(), 800);
  }

  function runScanFallback() {
    setPhase('scanning');
    setTimeout(success, 2100);
  }

  // Automatisk forsøg ved opstart (virker på browsere der ikke kræver et tryk)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const ok = await tryWebAuthn();
      if (cancelled) return;
      if (ok) success();
      else setPhase('idle'); // falder tilbage: kræver et tryk eller er ikke understøttet
    })();
    return () => { cancelled = true; };
  }, []);

  async function authenticate() {
    if (busy.current || phase === 'done') return;
    busy.current = true;
    await requestTiltPermission();            // bruger-gestus → sensor-adgang (holografisk skær)
    setPhase('prompting');
    const ok = await tryWebAuthn();           // nu med gestus → rigtig Face ID
    if (ok) success();
    else runScanFallback();                   // fallback-animation
    busy.current = false;
  }

  const tappable = phase === 'idle';
  return (
    <div className={'faceid faceid--' + phase} onClick={tappable ? authenticate : undefined}
         role="button" tabIndex={0}
         onKeyDown={(e) => { if (e.key === 'Enter' && tappable) authenticate(); }}>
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

      <p className="faceid__text">
        {phase === 'prompting' && 'Godkender med Face ID …'}
        {phase === 'idle' && 'Tryk for at logge ind med Face ID'}
        {phase === 'scanning' && 'Ansigtsgodkendelse …'}
        {phase === 'done' && 'Godkendt'}
      </p>
      <p className="faceid__hint">Rigtig Face ID via WebAuthn · ellers animation (mock)</p>
    </div>
  );
}
