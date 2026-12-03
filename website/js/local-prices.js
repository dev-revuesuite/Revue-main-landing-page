/**
 * Local-currency guide prices on the pricing cards (homepage and /pricing).
 *
 * Everyone is charged in Indian rupees. For visitors outside India this swaps
 * each "₹2,499" for roughly what that is in their own currency ("$27") and adds
 * "Charged as ₹2,499" under it, so the number shown is never mistaken for the
 * number charged.
 *
 * The page is static and can't know where a visitor is, so it asks the app:
 *   GET /qc-tool/api/geo  ->  { country, currency, inrPerUnit }
 * The rate table lives in the app only (src/lib/billing/display-currency.ts);
 * there is nothing to update here.
 *
 * Safe by default: visitors on Indian time make no request and see no change,
 * and if the request fails (or on a local preview, where /qc-tool isn't
 * proxied) the page simply stays in rupees.
 *
 * Preview another currency with ?currency=USD (EUR, GBP, AED, SGD, AUD, CAD).
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'revue:display-currency'; // same key as the app's currency switcher
  var PRICE_SELECTOR = '.v2-plan-price span, .v2-pricing-addon-price';
  var CURRENCY_CODE = /^[A-Z]{3}$/;
  var RUPEES = /₹\s*([\d,]+)/;

  /** ?currency=USD in the address: a deliberate preview, honoured anywhere. */
  function previewCurrency() {
    try {
      var fromUrl = (new URLSearchParams(window.location.search).get('currency') || '').toUpperCase();
      return CURRENCY_CODE.test(fromUrl) ? fromUrl : '';
    } catch (e) {
      return ''; // very old browser
    }
  }

  /** A currency the visitor picked in the app's switcher (same browser). */
  function savedCurrency() {
    try {
      var saved = (window.localStorage.getItem(STORAGE_KEY) || '').toUpperCase();
      return CURRENCY_CODE.test(saved) ? saved : '';
    } catch (e) {
      return ''; // storage blocked
    }
  }

  function onIndianTime() {
    try {
      var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return zone === 'Asia/Kolkata' || zone === 'Asia/Calcutta';
    } catch (e) {
      return false;
    }
  }

  /** "$27", "S$34", "AED 98": the prefix comes from the app, so both format alike. */
  function formatter(currency, prefix) {
    var lead = typeof prefix === 'string' && /^[A-Z$€£]{1,3} ?$/.test(prefix) ? prefix : currency + ' ';
    return function (amount) { return lead + amount.toLocaleString('en-US'); };
  }

  /** The text node inside `element` that holds the rupee amount, or null. */
  function rupeeTextNode(element) {
    for (var i = 0; i < element.childNodes.length; i++) {
      var node = element.childNodes[i];
      if (node.nodeType === 3 && RUPEES.test(node.nodeValue)) return node;
    }
    return null;
  }

  function apply(data) {
    if (!data || data.currency === 'INR' || !CURRENCY_CODE.test(data.currency)) return;
    var rate = Number(data.inrPerUnit);
    if (!(rate > 0)) return;
    var format = formatter(data.currency, data.prefix);

    var changed = 0;
    var elements = document.querySelectorAll(PRICE_SELECTOR);
    for (var i = 0; i < elements.length; i++) {
      var element = elements[i];
      var node = rupeeTextNode(element);
      if (!node) continue;
      var match = RUPEES.exec(node.nodeValue);
      var rupees = parseInt(match[1].replace(/,/g, ''), 10);
      if (!(rupees >= 0)) continue;

      // Whole units; a real price never shows as 0.
      var local = rupees === 0 ? 0 : Math.max(1, Math.round(rupees / rate));
      // A function, not a string: in a replacement string "$1" (as in "$106") means
      // "the matched text", which garbled dollar prices.
      var shown = format(local);
      node.nodeValue = node.nodeValue.replace(RUPEES, function () { return shown; });
      changed++;

      if (rupees > 0) {
        var line = element.closest('p') || element;
        var note = document.createElement('p');
        note.className = 'v2-price-inr-note';
        note.textContent = 'Charged as ' + match[0].replace(/\s+/g, '');
        line.insertAdjacentElement('afterend', note);
      }
    }
    if (!changed) return;

    // Keep the plan cards level: every card gets the extra line, empty where
    // there is nothing to say (Free, Enterprise), so buttons still line up.
    var planPrices = document.querySelectorAll('.v2-plan-price');
    for (var j = 0; j < planPrices.length; j++) {
      var next = planPrices[j].nextElementSibling;
      if (next && next.classList.contains('v2-price-inr-note')) continue;
      var spacer = document.createElement('p');
      spacer.className = 'v2-price-inr-note';
      spacer.setAttribute('aria-hidden', 'true');
      spacer.textContent = '\u00a0';
      planPrices[j].insertAdjacentElement('afterend', spacer);
    }

    // One plain sentence under the first block of prices.
    var grid = document.querySelector('.v2-pricing-home-grid');
    if (grid) {
      var footnote = document.createElement('p');
      footnote.className = 'v2-price-inr-footnote';
      footnote.textContent = 'Prices in ' + data.currency +
        ' are approximate. You’re charged in Indian rupees (INR); your bank sets the final rate.';
      grid.insertAdjacentElement('afterend', footnote);
    }
  }

  function run() {
    var preview = previewCurrency();
    // In India only a deliberate preview changes anything: a currency saved
    // earlier (while travelling, or while testing) never moves an Indian
    // visitor off rupees, exactly as in the app. No request is made.
    var wanted = preview || (onIndianTime() ? 'INR' : savedCurrency());
    if (wanted === 'INR') return;
    if (!window.fetch || !document.querySelector(PRICE_SELECTOR)) return;

    var url = '/qc-tool/api/geo' + (wanted ? '?currency=' + encodeURIComponent(wanted) : '');
    window.fetch(url, { credentials: 'omit' })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(apply)
      .catch(function () { /* stays in rupees */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
