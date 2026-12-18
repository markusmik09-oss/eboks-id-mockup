/* e-Boks mockup – app-logik. Skoleprojekt i informatik.
   Al data er opdigtet demo-data. Intet sendes nogen steder. */
(function () {
  'use strict';

  /* ---------------- Demo-data ---------------- */
  var MAIL = [
    {
      id: 'm1', sender: 'Niels Brock Business College', logo: 'bank', logoChar: '🛡️',
      subject: 'EUX - 1. påtænkte advarsel frafaldes', date: 'mandag', unread: true, clip: false,
      body: ['Kære Tobias Bendix',
        'Vi skriver til dig for at oplyse, at den 1. påtænkte advarsel vedrørende din studieaktivitet frafaldes.',
        'Din fremmødeprocent er igen tilfredsstillende, og der foretages derfor ingen yderligere.',
        'Du er altid velkommen til at kontakte studievejledningen, hvis du har spørgsmål.'],
      sign: 'Med venlig hilsen\nStudieadministrationen, Niels Brock', attach: null
    },
    {
      id: 'm2', sender: 'Styrelsen for Samfundssik...', logo: 'crown', logoChar: '👑',
      subject: 'Forbered dig på kriser', date: '11. dec.', unread: true, clip: true,
      body: ['Kære borger',
        'Alle i Danmark opfordres til at kunne klare sig selv i mindst tre døgn i tilfælde af en krise.',
        'I den vedhæftede folder kan du læse, hvordan du forbereder dit beredskab derhjemme – vand, mad, medicin og information.'],
      sign: 'Venlig hilsen\nStyrelsen for Samfundssikkerhed',
      attach: { name: 'Beredskabsfolder.pdf', size: '1,4 MB' }
    },
    {
      id: 'm3', sender: 'Niels Brock Business College', logo: 'bank', logoChar: '🛡️',
      subject: 'EUX - 1. påtænkte advarsel, studieaktivitet', date: '6. dec.', unread: false, clip: false,
      body: ['Kære Tobias Bendix',
        'Vi har registreret et fravær, der overskrider skolens grænse for studieaktivitet.',
        'Dette er en 1. påtænkt advarsel. Kontakt din studievejleder hurtigst muligt.'],
      sign: 'Med venlig hilsen\nStudieadministrationen, Niels Brock', attach: null
    },
    {
      id: 'm4', sender: 'Niels Brock Business College', logo: 'bank', logoChar: '🛡️',
      subject: 'Sprogskole informationsaften januar 2027', date: '4. dec.', unread: false, clip: true,
      body: ['Kære elev',
        'Vi inviterer til informationsaften om vores sprogskoletilbud i januar 2027.',
        'Tilmeld dig via det vedhæftede link. Vi glæder os til at se dig.'],
      sign: 'Venlig hilsen\nNiels Brock',
      attach: { name: 'Invitation_sprogskole.pdf', size: '620 KB' }
    },
    {
      id: 'm5', sender: 'Skatteforvaltningen', logo: 'tax', logoChar: '🏛️',
      subject: 'Forskudsopgørelse 2027', date: '28. nov.', unread: false, clip: true,
      body: ['Din forskudsopgørelse for 2027 er nu klar.',
        'Tjek at tallene passer med din forventede indkomst, så du betaler den rigtige skat.'],
      sign: 'Skatteforvaltningen',
      attach: { name: 'Forskudsopgørelse_2027.pdf', size: '340 KB' }
    },
    {
      id: 'm6', sender: 'Gladsaxe Kommune', logo: 'kommune', logoChar: '🏢',
      subject: 'Brev fra byrådet om kommunalvalget', date: '14. nov.', unread: false, clip: false,
      body: ['Kære borger',
        'Byrådet informerer om det kommende kommunalvalg og dine muligheder for at stemme.'],
      sign: 'Gladsaxe Kommune', attach: null
    }
  ];

  var CATEGORIES = [
    { name: 'Banker og sparekasser', count: 78 },
    { name: 'Benzin og olie', count: 6 },
    { name: 'El og forsyning', count: 147 },
    { name: 'Fagforeninger og A-kasser', count: 35 },
    { name: 'Forsikring og pension', count: 52 },
    { name: 'Kommuner', count: 98 },
    { name: 'Sundhed og medicin', count: 41 },
    { name: 'Teleselskaber', count: 18 },
    { name: 'Uddannelse', count: 63 }
  ];

  /* ---------------- Tilstand ---------------- */
  var state = { walletActivated: false };

  /* ---------------- Hjælpere ---------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var SHEETS = ['walletcard', 'message'];

  function show(screenName) {
    $all('.screen').forEach(function (s) {
      s.classList.toggle('is-active', s.dataset.screen === screenName);
    });
    // tabbar skjules på sheet-skærme
    $('#app').classList.toggle('sheet-open', SHEETS.indexOf(screenName) !== -1);
    // marker aktiv tab
    var tabForScreen = screenName;
    $all('.tab').forEach(function (t) {
      t.classList.toggle('is-active', t.dataset.tab === tabForScreen);
    });
    // scroll til top
    var active = $('.screen.is-active .scroll');
    if (active) active.scrollTop = 0;
  }

  /* ---------------- Render: postlister ---------------- */
  function mailItemHTML(m, mini) {
    return '<li class="mailitem' + (m.unread ? '' : ' is-read') + '" data-open="' + m.id + '">' +
      '<span class="senderlogo senderlogo--' + m.logo + '">' + m.logoChar + '</span>' +
      '<div class="mailitem__main">' +
        '<div class="mailitem__sender">' + m.sender + '</div>' +
        '<div class="mailitem__subject">' + m.subject + '</div>' +
      '</div>' +
      '<div class="mailitem__meta">' +
        '<span class="mailitem__date">' + m.date + '</span>' +
        (m.clip ? '<span class="mailitem__clip">📎</span>' : (m.unread ? '<span class="mailitem__dot"></span>' : '')) +
      '</div>' +
    '</li>';
  }

  function renderMail() {
    $('#homeMail').innerHTML = MAIL.slice(0, 4).map(function (m) { return mailItemHTML(m, true); }).join('');
    $('#fullMail').innerHTML = MAIL.map(function (m) { return mailItemHTML(m, false); }).join('');
  }

  function renderCategories() {
    $('#catList').innerHTML = CATEGORIES.map(function (c) {
      return '<li class="cat" data-noop><span class="cat__name">' + c.name + '</span>' +
        '<span class="cat__count">' + c.count + ' afsendere</span></li>';
    }).join('');
  }

  /* ---------------- Render: besked ---------------- */
  function openMessage(id) {
    var m = MAIL.filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    m.unread = false;
    var paras = m.body.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    var sign = '<p class="doc__sign">' + m.sign.replace(/\n/g, '<br>') + '</p>';
    var attach = m.attach ? (
      '<div class="attach" data-noop>' +
        '<span class="attach__ic">PDF</span>' +
        '<span class="attach__name">' + m.attach.name + '</span>' +
        '<span class="attach__size">' + m.attach.size + '</span>' +
      '</div>') : '';
    $('#messageBody').innerHTML =
      '<div class="msg__head">' +
        '<div class="msg__sender">' +
          '<span class="senderlogo senderlogo--' + m.logo + '">' + m.logoChar + '</span>' +
          '<div><div class="msg__sendername">' + m.sender + '</div>' +
          '<div class="msg__sendersub">Afsender · verificeret</div></div>' +
        '</div>' +
        '<div class="msg__title">' + m.subject + '</div>' +
        '<div class="msg__date">Modtaget ' + m.date + '</div>' +
      '</div>' +
      '<div class="msg__actions">' +
        '<button class="btn btn--dark" data-noop>Svar</button>' +
        '<button class="btn btn--dark" data-noop>Gem</button>' +
      '</div>' +
      attach +
      '<div class="msg__doc"><h3>' + m.sender + '</h3>' + paras + sign + '</div>' +
      '<div class="scroll__pad"></div>';
    renderMail();
    show('message');
  }

  /* ---------------- Render: wallet-kort ---------------- */
  function openWalletCard(kind) {
    var isAge = kind === 'age';
    $('#wcTitle').textContent = isAge ? 'Aldersbevis' : 'e-Boks ID';
    var card = isAge ?
      ('<div class="bigcard bigcard--age">' +
        '<div><div class="bigcard__brand">e\u200bBoks</div><div class="bigcard__kind">ALDERSBEVIS</div></div>' +
        '<div class="bigcard__row"><span class="bigcard__photo">🧑</span>' +
        '<span class="bigcard__person">Tobias Bendix</span><span class="bigcard__age">18+</span></div>' +
       '</div>')
      :
      ('<div class="bigcard bigcard--id">' +
        '<div><div class="bigcard__brand">e\u200bBoks</div><div class="bigcard__kind">E-BOKS ID</div></div>' +
        '<div class="bigcard__row"><span class="bigcard__photo">🧑</span>' +
        '<span class="bigcard__person">Navn: Tobias Bendix</span></div>' +
       '</div>');

    var desc = isAge ?
      'Aldersbevis er din digitale bekræftelse af, at du er over 18 år. Du kan vise det, uden at dele andre personlige oplysninger.' :
      'e-Boks ID er din digitale identitet, som du nemt og sikkert kan bruge online til at logge ind og bekræfte, hvem du er.';

    $('#walletCardBody').innerHTML =
      '<div class="wcdetail">' + card +
        '<div class="wcactions">' +
          '<div class="wcrow" data-action="show-qr">Vis QR kode<span class="chev">›</span></div>' +
          '<div class="wcrow" data-noop>Del dine oplysninger<span class="chev">›</span></div>' +
        '</div>' +
        '<div id="qrSlot"></div>' +
        '<button class="wcremove" data-noop>Fjern kort</button>' +
        '<p class="wcdesc">' + desc + '</p>' +
        '<div class="scroll__pad"></div>' +
      '</div>';
    show('walletcard');
  }

  function showQR() {
    var slot = $('#qrSlot');
    if (!slot || slot.dataset.shown) return;
    slot.dataset.shown = '1';
    slot.innerHTML =
      '<div class="qrwrap"><div id="qr" class="qr"></div><span class="qr__badge">Demo</span></div>' +
      '<p class="qrnote">QR-koden er kun til visning og kan ikke skannes.</p>';
    if (window.DecorativeQR) {
      window.DecorativeQR.render($('#qr'), { modules: 29, seed: 20261218 });
    }
  }

  /* ---------------- e-Wallet aktivering ---------------- */
  function activateWallet() {
    state.walletActivated = true;
    $('#walletSetup').hidden = true;
    $('#walletActive').hidden = false;
  }

  /* ---------------- Hændelser (event delegation) ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-open],[data-action],[data-noop]');
    if (!t) return;

    if (t.hasAttribute('data-noop')) { e.preventDefault(); return; }

    if (t.dataset.open) { openMessage(t.dataset.open); return; }

    if (t.dataset.tab) { show(t.dataset.tab); return; }

    switch (t.dataset.action) {
      case 'activate-wallet': activateWallet(); break;
      case 'scan': // "Scan" åbner e-Wallet/QR-visning
        if (!state.walletActivated) activateWallet();
        openWalletCard('id'); showQR(); break;
      case 'open-id': openWalletCard('id'); break;
      case 'open-age': openWalletCard('age'); break;
      case 'show-qr': showQR(); break;
      case 'logout':
        alert('Dette er et mockup til et skoleprojekt – der er ikke noget rigtigt login at logge af.');
        break;
    }
  });

  /* ---------------- Init ---------------- */
  renderMail();
  renderCategories();
  show('home');
})();
