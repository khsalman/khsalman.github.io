// Zakat calculator on the Zakat Book page. Everything is worked out in the browser.
(function () {
  var f = document.getElementById('zb-form'); if (!f) return;
  var OZ = 31.1034768, TOLA = 11.6638038;
  var $ = function (id) { return document.getElementById(id); };
  var example = { cash: 12000, invest: 6500, debts: 1800 }, edited = false, prices = null, typed = {};
  var num = function (id) { var v = parseFloat($(id).value); return isFinite(v) && v > 0 ? v : 0; };
  var cur = function () { return $('cur').value; };
  function money(v) {
    try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur() }).format(v); }
    catch (e) { return cur() + ' ' + v.toFixed(2); }
  }
  function rate(c) { return prices ? prices.usd[c.toLowerCase()] || 0 : 0; }
  function fillPrices() {
    if (!prices) return;
    var r = rate(cur()) || 0;
    if (!typed.gold && prices.usd.xau) $('pgold').value = (r / prices.usd.xau / OZ).toFixed(2);
    if (!typed.silver && prices.usd.xag) $('psilver').value = (r / prices.usd.xag / OZ).toFixed(2);
  }
  function nice(v) { var p = Math.pow(10, Math.max(0, Math.floor(Math.log10(v)) - 1)); return Math.round(v / p) * p; }
  function fillExample() {
    if (edited) return;
    var r = rate(cur()) || 1;
    Object.keys(example).forEach(function (k) { $(k).value = nice(example[k] * r); });
  }
  function calc() {
    var g = num('pgold'), s = num('psilver'), std = f.elements.nisab.value;
    var gold = num('gold') * ($('gunit').value === 'tola' ? TOLA : 1) * g * parseFloat($('karat').value) / 24;
    var silver = num('silver') * ($('sunit').value === 'tola' ? TOLA : 1) * s;
    var wealth = num('cash') + num('invest') + gold + silver - num('debts');
    var nisab = std === 'gold' ? 85 * g : 595 * s;
    var needs = !nisab || (num('gold') && !g) || (num('silver') && !s);
    if (needs) {
      $('due').textContent = 'Add a price';
      $('verdict').textContent = 'Enter the gold and silver price per gram to see your Zakat.';
      $('prices').open = true; $('bar').style.width = '0';
      $('wealth').textContent = $('nis').textContent = '-'; return;
    }
    var due = wealth >= nisab ? Math.round(wealth * 2.5) / 100 : 0;
    $('due').textContent = money(due);
    $('verdict').textContent = due ? 'Your wealth has reached the nisab, so 2.5% is due once a lunar year has passed.'
      : 'Your wealth is below the ' + std + ' nisab, so no Zakat is due.';
    $('wealth').textContent = money(wealth); $('nis').textContent = money(nisab);
    $('bar').style.width = (wealth <= 0 ? 0 : wealth < nisab ? 40 * wealth / nisab : 40 + 58 * (1 - nisab / wealth)) + '%';
  }
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  f.addEventListener('input', function (e) {
    if (e.target.id === 'pgold') typed.gold = true;
    else if (e.target.id === 'psilver') typed.silver = true;
    else if (e.target.id === 'cur') { typed = {}; if (!prices) { $('pgold').value = $('psilver').value = ''; } fillPrices(); fillExample(); }
    else if (e.target.type === 'number') edited = true;
    calc();
  });
  var urls = ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json', 'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json'];
  function load(i) {
    if (i >= urls.length) { $('stamp').textContent = 'Today\'s prices could not be loaded. Enter them yourself'; calc(); return; }
    fetch(urls[i]).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      if (!d.usd || !d.usd.xau || !d.usd.xag) throw 0;
      prices = d; fillPrices(); fillExample();
      $('stamp').textContent = 'Metal prices from ' + new Date(d.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '. Change them';
      calc();
    }).catch(function () { load(i + 1); });
  }
  load(0);
})();
