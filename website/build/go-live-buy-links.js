#!/usr/bin/env node
/**
 * Go-live switch for the paid-plan buttons on the pricing cards.
 *
 * Until payments are live, the Plus and Business cards on the homepage and the
 * pricing page show a disabled "Coming Soon". Run this when billing is switched
 * on in the app to turn them into "Buy" links:
 *
 *   node website/build/go-live-buy-links.js            # Coming Soon -> Buy links
 *   node website/build/go-live-buy-links.js --revert   # back to Coming Soon
 *   node website/build/go-live-buy-links.js --check    # only report the state
 *
 * The links go to signup with the plan in the URL
 * (https://revuesuite.com/qc-tool/signup?plan=plus&cycle=monthly). The app
 * remembers it through signup and pre-selects that plan on its
 * "How do you want to start?" screen. The link itself grants nothing.
 *
 * It only edits the two hand-written pages (index.html, pages/pricing.html) and
 * refuses to write unless it finds exactly one Plus and one Business button in
 * each, in the expected order (Free, Plus, Business, Enterprise).
 */
const fs = require('fs');
const path = require('path');

const PAGES = [path.join(__dirname, '..', 'index.html'), path.join(__dirname, '..', 'pages', 'pricing.html')];
const SIGNUP = 'https://revuesuite.com/qc-tool/signup';
const PLANS = [
  { id: 'plus', label: 'Buy Plus' },
  { id: 'business', label: 'Buy Business' },
];

const COMING_SOON = '<span class="v2-plan-cta v2-plan-cta--primary is-coming-soon" aria-disabled="true">Coming Soon</span>';
const buyLink = (plan) =>
  `<a class="v2-plan-cta v2-plan-cta--primary" href="${SIGNUP}?plan=${plan.id}&amp;cycle=monthly">${plan.label}</a>`;

const count = (text, needle) => text.split(needle).length - 1;

function stateOf(html) {
  const soon = count(html, COMING_SOON);
  const live = PLANS.every((plan) => count(html, buyLink(plan)) === 1);
  if (soon === PLANS.length && !PLANS.some((plan) => html.includes(buyLink(plan)))) return 'coming-soon';
  if (soon === 0 && live) return 'live';
  return 'unexpected';
}

function goLive(html) {
  // The cards are in order: the first "Coming Soon" is Plus, the second Business.
  let i = 0;
  return html.split(COMING_SOON).reduce((out, part, index) => (index === 0 ? part : out + buyLink(PLANS[i++]) + part), '');
}

function revert(html) {
  return PLANS.reduce((out, plan) => out.replace(buyLink(plan), COMING_SOON), html);
}

const mode = process.argv.includes('--revert') ? 'revert' : process.argv.includes('--check') ? 'check' : 'go-live';
const wanted = mode === 'revert' ? 'live' : 'coming-soon';
const pages = PAGES.map((file) => ({ file, html: fs.readFileSync(file, 'utf8') }));

for (const page of pages) {
  const state = stateOf(page.html);
  console.log(`${path.relative(path.join(__dirname, '..', '..'), page.file)}: ${state}`);
  page.state = state;
}
if (mode === 'check') process.exit(0);

const done = mode === 'revert' ? 'coming-soon' : 'live';
if (pages.every((page) => page.state === done)) {
  console.log('Nothing to do.');
  process.exit(0);
}
if (pages.some((page) => page.state !== wanted && page.state !== done)) {
  console.error('Stopped: a page is not in the expected state. Nothing was changed.');
  process.exit(1);
}

for (const page of pages) {
  if (page.state === done) continue;
  const next = mode === 'revert' ? revert(page.html) : goLive(page.html);
  if (stateOf(next) !== done) {
    console.error(`Stopped: could not update ${page.file} cleanly. Nothing was changed.`);
    process.exit(1);
  }
  page.next = next;
}
for (const page of pages) {
  if (page.next) fs.writeFileSync(page.file, page.next);
}
console.log(mode === 'revert' ? 'Buttons are back to "Coming Soon".' : 'Plus and Business buttons now link to signup.');
