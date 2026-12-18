/* Dekorativ "QR-kode". Den er med vilje IKKE en gyldig QR-kode og kan ikke skannes.
   Den tegner finder-mønstre i tre hjørner + et pseudo-tilfældigt modul-gitter,
   så den ligner en QR visuelt (til et skole-mockup). */
(function (global) {
  function pseudoRandom(seed) {
    // lille deterministisk generator, så koden ser ens ud hver gang
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  function isFinderZone(r, c, n) {
    const inBox = (br, bc) => r >= br && r < br + 7 && c >= bc && c < bc + 7;
    return inBox(0, 0) || inBox(0, n - 7) || inBox(n - 7, 0);
  }

  function drawFinder(parts, br, bc, unit) {
    // ydre 7x7 ramme, hvid ring, 3x3 fyldt center
    parts.push(rect(bc, br, 7, 7, unit, '#000'));
    parts.push(rect(bc + 1, br + 1, 5, 5, unit, '#fff'));
    parts.push(rect(bc + 2, br + 2, 3, 3, unit, '#000'));
  }

  function rect(cx, ry, w, h, unit, fill) {
    return '<rect x="' + (cx * unit) + '" y="' + (ry * unit) + '" width="' + (w * unit) +
      '" height="' + (h * unit) + '" fill="' + fill + '"/>';
  }

  function render(el, opts) {
    opts = opts || {};
    const n = opts.modules || 29;           // antal moduler pr. side
    const rnd = pseudoRandom(opts.seed || 1337);
    const unit = 100 / n;                    // viewBox 0..100
    const parts = [];
    parts.push('<rect x="0" y="0" width="100" height="100" fill="#fff"/>');

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (isFinderZone(r, c, n)) continue;
        if (rnd() > 0.52) parts.push(rect(c, r, 1, 1, unit, '#000'));
      }
    }
    drawFinder(parts, 0, 0, unit);
    drawFinder(parts, 0, n - 7, unit);
    drawFinder(parts, n - 7, 0, unit);

    el.innerHTML = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" ' +
      'shape-rendering="crispEdges" role="img" aria-label="Dekorativ QR-kode (kan ikke skannes)">' +
      parts.join('') + '</svg>';
  }

  global.DecorativeQR = { render: render };
})(window);
