// Opdigtet demo-data til e-Boks mockup (skoleprojekt). Intet er rigtige kontooplysninger.
export const USER = 'Tobias Bendix';
export const AGE = '18+';

export const MAIL = [
  { id: 'm1', sender: 'Niels Brock Business College', type: 'nb', subject: 'EUX - 1. påtænkte advarsel frafaldes', date: 'mandag', unread: true, clip: false,
    body: ['Kære ' + USER, 'Vi skriver for at oplyse, at den 1. påtænkte advarsel vedrørende din studieaktivitet frafaldes.', 'Din fremmødeprocent er igen tilfredsstillende, og der foretages derfor ikke yderligere.'],
    sign: 'Med venlig hilsen\nStudieadministrationen, Niels Brock', attach: null },
  { id: 'm2', sender: 'Styrelsen for Samfundssik...', type: 'crown', subject: 'Forbered dig på kriser', date: '11. dec.', unread: true, clip: true,
    body: ['Kære borger', 'Alle i Danmark opfordres til at kunne klare sig selv i mindst tre døgn i tilfælde af en krise.', 'I den vedhæftede folder kan du læse, hvordan du forbereder dit beredskab derhjemme.'],
    sign: 'Venlig hilsen\nStyrelsen for Samfundssikkerhed', attach: { name: 'Beredskabsfolder.pdf', size: '1,4 MB' } },
  { id: 'm3', sender: 'Niels Brock Business College', type: 'nb', subject: 'EUX - 1. påtænkte advarsel, studieaktivitet', date: '6. dec.', unread: false, clip: false,
    body: ['Kære ' + USER, 'Vi har registreret fravær, der overskrider skolens grænse for studieaktivitet.', 'Dette er en 1. påtænkt advarsel. Kontakt din studievejleder hurtigst muligt.'],
    sign: 'Med venlig hilsen\nStudieadministrationen, Niels Brock', attach: null },
  { id: 'm4', sender: 'Niels Brock Business College', type: 'nb', subject: 'Sprogskole informationsaften januar 2027', date: '4. dec.', unread: false, clip: true,
    body: ['Kære elev', 'Vi inviterer til informationsaften om vores sprogskoletilbud i januar 2027.', 'Tilmeld dig via det vedhæftede link.'],
    sign: 'Venlig hilsen\nNiels Brock', attach: { name: 'Invitation_sprogskole.pdf', size: '620 KB' } },
  { id: 'm5', sender: 'Niels Brock Business College', type: 'nb', subject: 'EUX - 1. påtænkte advarsel frafaldes', date: '30. nov.', unread: false, clip: false,
    body: ['Kære ' + USER, 'Den tidligere påtænkte advarsel frafaldes.'], sign: 'Niels Brock', attach: null },
  { id: 'm6', sender: 'COOP DANMARK A/S', type: 'coop', subject: 'Coop - Lønseddel 01.11.2026 - 30.11.2026', date: '28. nov.', unread: false, clip: true,
    body: ['Din lønseddel for perioden 01.11.2026 - 30.11.2026 er nu klar.', 'Se vedhæftede dokument for detaljer.'],
    sign: 'Coop Danmark A/S', attach: { name: 'Lønseddel_nov_2026.pdf', size: '210 KB' } },
  { id: 'm7', sender: 'Niels Brock Business College', type: 'nb', subject: 'Ungdomskort og SU ved skift fra GF1 til GF2', date: '27. nov.', unread: false, clip: false,
    body: ['Information om ungdomskort og SU i forbindelse med skift fra GF1 til GF2.'], sign: 'Niels Brock', attach: null },
  { id: 'm8', sender: 'Niels Brock Business College', type: 'nb', subject: 'Valg af uddannelsesretning (USF)', date: '27. nov.', unread: false, clip: false,
    body: ['Husk at vælge uddannelsesretning (USF) inden fristen.'], sign: 'Niels Brock', attach: null },
  { id: 'm9', sender: 'Salling Group', type: 'salling', subject: 'Din kvittering', date: '27. nov.', unread: false, clip: false,
    body: ['Tak for dit køb. Din digitale kvittering er vedhæftet.'], sign: 'Salling Group', attach: null },
];

export const CATEGORIES = [
  ['Banker og sparekasser', 78], ['Benzin og olie', 6], ['El og forsyning', 147],
  ['Fagforeninger og A-kasser', 35], ['Forsikring', 61], ['Konto- og kreditkort', 26],
  ['Løn og feriepenge', 47], ['Pension', 31], ['Realkredit', 8], ['Tele og internet', 13],
  ['Bolig og Ejendom', 87], ['Tandlæger', 822], ['Øvrige afsendere', 4115],
];

export const PLUS = [
  ['red', 'Drifts- og serviceinformation fra e-Boks', 'e', 'Serviceinformation', 'Tilføj'],
  ['blue', 'Få dine kvitteringer digitalt', '◆', 'Storebox', 'Tilføj'],
  ['dark', 'Få styr på dine adgangskoder', '🔑', 'Kodehusker', 'Tilføj'],
  ['teal', 'Din bils digitale servicebog', '🚗', 'Digital Servicebog', 'Tilføj'],
  ['teal', 'Alle dokumenter relateret til din bolig', '🏠', 'Mit hjem', 'Tilføj'],
  ['dark', 'Få en oversigt over dine værdigenstande', '💎', 'Værdigenstande', 'Tilføj'],
  ['teal', 'Upload og brug dine gavekort og kundekort digitalt', '🎁', 'Mine kundekort', 'Tilføj'],
  ['red', 'Organiser dine vigtige dokumenter', '📁', 'Vigtige dokumenter', 'Tilføj'],
  ['red', 'Hold dig opdateret', 'e', 'e-Boks anbefaler', 'Åbn'],
];

export const DESC = {
  id: 'e-Boks ID er din digitale identitet, som du nemt og sikkert kan bruge online til at logge ind på andre tjenester og til at bevise, hvem du er ved personligt fremmøde.',
  age: 'Aldersbeviset lader dig bekræfte din alder og samtidig forblive anonym. Du kan bruge det online eller fysisk til køb med aldersgrænse og ved adgang til koncerter og natteliv.',
};

export const SHARENOTE = "Læs mere om e-Boks' behandling af dine data i vores privatlivspolitik. Du kan til enhver tid trække dit samtykke tilbage, men dette påvirker ikke lovligheden af behandlingen før tilbagetrækningen.";
