// Forsøger telefonens rigtige Face ID / biometri via Web Authentication API.
// Returnerer true hvis brugeren godkendte. Kaldes fra en bruger-gestus (login-tryk).
export async function tryFaceID() {
  if (typeof window === 'undefined') return false;
  if (!window.PublicKeyCredential || !navigator.credentials || !window.isSecureContext) return false;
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
    return false; // afvist, timeout eller ikke understøttet
  }
}
