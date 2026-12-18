# e-Boks – Mockup (skoleprojekt i informatik)

Et **UI-mockup** af e-Boks-appen bygget i **Next.js** (App Router) som en installérbar PWA i dark mode.
Lavet som skoleprojekt i informatik. Ikke tilknyttet e-Boks A/S.

> Hver skærm har en diskret **"MOCKUP"**-boks i øverste højre hjørne. QR-koden er dekorativ og kan
> **ikke** skannes. Face ID-flowet er en ren animation uden rigtig biometri. Al post, navne og
> oplysninger er opdigtet demo-data; der er intet rigtigt login, og intet sendes nogen steder.

## Funktioner
- **Velkomst-/login-skærm:** som i den rigtige app — "eBoks.dk"-logo øverst, profilkort med
  "Tobias Bendix" og sidepunkter (`components/Welcome.jsx`). Et tryk logger ind.
- **Ægte Face ID via WebAuthn:** login-trykket udløser telefonens rigtige biometri gennem
  Web Authentication API (`lib/webauthn.js`). Lykkes det, logges der ind. Kan det ikke
  (ikke understøttet eller afvist), vises en scanner-animation (`components/FaceScan.jsx`).
  Intet biometrisk data forlader enheden.
- **Holografisk skær på ID-kortene (KUN gyroskop):** skæret på e-Boks ID og Aldersbevis bevæger sig
  udelukkende når telefonen fysisk vippes (`DeviceOrientationEvent`). Ingen idle-animation og ingen
  mus-fallback — i hvile er skæret usynligt (`lib/tilt.js` + `components/HoloCard.jsx`).
- **Dynamisk QR-kode:** QR-koden skifter mønster ca. hvert 1,2 sek. som en sikkerhedskode. Den er
  dekorativ og kan ikke skannes til noget rigtigt.
- **Rigtige afsender-logoer:** Niels Brock, Styrelsen for Samfundssikkerhed og Coop er udklippet fra
  skærmoptagelsen (`public/logos/`); e-Boks-logoet er gengivet i CSS.
- **Skærme (1:1 efter skærmoptagelse):** Hjem, Post (med dokumentvisning), Afsendere, Plus, Profil,
  e-Boks ID / Aldersbevis-detalje, "Del dine oplysninger" og QR-visning.
- **PWA:** manifest + service worker, kan installeres via "Føj til hjemmeskærm".
- Åbn `index.html#open` for at springe Face ID over ved fremvisning.

## Teknik
Next.js 16 (App Router, JavaScript/JSX), statisk eksport (`output: 'export'`). Ingen backend.

## Kør lokalt
```bash
cd eboks-id-mockup
npm install
npm run dev        # http://localhost:3000
```
Produktion / statisk eksport (mappen `out/`):
```bash
npm run build
npx serve out      # eller en anden statisk server
```
Den holografiske effekt virker bedst på en rigtig telefon (gyroskop). På computer styres skæret af musen.

## Projektstruktur
```
app/            layout.jsx, page.jsx, globals.css
components/     EBoksApp.jsx, FaceIDGate.jsx, HoloCard.jsx, DecorativeQR.jsx
lib/            data.js (demo-data), tilt.js (gyroskop/skær)
public/         manifest.webmanifest, service-worker.js, icons/icon.svg
legacy/         den tidligere rene HTML-udgave (ikke en del af Next.js-appen)
```

## Deploy (GitHub Pages)
1. Push mappen til et repo (fx `eboks-id`).
2. Byg statisk: `npm run build` → indholdet ligger i `out/`.
3. Udgiv `out/` via GitHub Pages (eller brug en Actions-workflow til Next.js static export).
   Bemærk: ved projekt-sider (`/<repo>/`) kan `basePath`/`assetPrefix` i `next.config.mjs` være nødvendigt.
