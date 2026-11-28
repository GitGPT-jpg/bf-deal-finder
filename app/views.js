// HTML for each page, built from the deal data. Every value is escaped before it goes into the page.

import { VERDICTS } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const save = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${escape(d.verdict)}" title="${escape(v.blurb)}">${escape(v.label)}</span>`;
}

export function card(d) {
  return `<article class="card">
  <div class="card-top">
    <span class="cat">${escape(d.category)}</span>
    ${verdictBadge(d)}
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(save(d))}</p>
  <p class="why">${escape(d.why)}</p>
  <p class="meta">Checked ${day(d.checked)}</p>
  <p><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function cards(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches those filters. Try clearing one.</p>';
  return `<div class="grid">${deals.map(card).join('')}</div>`;
}

export function list(deals, filters) {
  const { categories, stores } = filters;
  const catOpts = categories.map((c) => `<label class="chip"><input type="checkbox" data-filter="category" value="${escape(c)}"> ${escape(c)}</label>`).join('');
  const storeOpts = stores.map((s) => `<label class="chip"><input type="checkbox" data-filter="store" value="${escape(s)}"> ${escape(s)}</label>`).join('');
  return `<section class="hero">
  <h1>Black Friday, checked.</h1>
  <p class="lede">47 real deals, every price read by hand on Nov 28, 2026 — with a verdict on whether each one is <em>actually</em> a deal, and the evidence behind it.</p>
  <p class="stats"><strong>${deals.length} deals</strong> · <strong>${deals.filter((d) => d.verdict === 'new-low').length} new lows</strong> · <strong>${deals.filter((d) => d.verdict === 'strong').length} strong prices</strong> · prices checked <strong>Nov 28, 2026 01:00 UTC</strong></p>
</section>
<section class="controls">
  <label class="search">Search <input id="q" type="search" placeholder="AirPods, TV, Dyson…" autocomplete="off"></label>
  <div class="filter-group"><span class="filter-label">Category</span><div class="chips" id="cat-chips">${catOpts}</div></div>
  <div class="filter-group"><span class="filter-label">Store</span><div class="chips" id="store-chips">${storeOpts}</div></div>
  <div class="filter-group"><span class="filter-label">Minimum discount</span>
    <select id="min-off">
      <option value="0">Any discount</option>
      <option value="20">20% off or more</option>
      <option value="30">30% off or more</option>
      <option value="40">40% off or more</option>
      <option value="50">50% off or more</option>
    </select>
  </div>
  <div class="filter-group"><span class="filter-label">Verdict</span>
    <select id="verdict">
      <option value="">All verdicts</option>
      <option value="new-low">New low only</option>
      <option value="strong">Strong price or better</option>
      <option value="good">Good price or better</option>
    </select>
  </div>
  <div class="filter-group"><span class="filter-label">Sort by</span>
    <select id="sort">
      <option value="off">Biggest discount</option>
      <option value="save">Biggest saving ($)</option>
      <option value="price-asc">Lowest price</option>
      <option value="price-desc">Highest price</option>
    </select>
  </div>
</section>
<p class="count" id="count"></p>
<div id="results">${cards(deals)}</div>
<section class="how">
  <h2>How the verdict works</h2>
  <ul>
    <li><span class="verdict verdict-new-low">New low</span> — the lowest price the deal roundups have ever reported for it. Buy now.</li>
    <li><span class="verdict verdict-strong">Strong price</span> — a deep cut, roughly 35% or more, at or near the lowest price seen.</li>
    <li><span class="verdict verdict-good">Good price</span> — a solid 20–35% cut on a popular item.</li>
    <li><span class="verdict verdict-routine">Routine sale</span> — under 20% off, or a price seen before. Buy only if you need it.</li>
  </ul>
  <p>Every price was read in a deals roundup that names the store — Mashable, CNN Underscored, Slickdeals, 9to5Mac, AppleInsider, The Verge, Yahoo Shopping and others — on Nov 28, 2026. Prices move fast during the sale; the store page is the final word, so check it before you buy.</p>
</section>`;
}

export function deal(d) {
  const v = VERDICTS[d.verdict];
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(save(d))} off the usual price.</p>
  <h2>Is it really a deal?</h2>
  <p><strong>${escape(v.label)}.</strong> ${escape(v.blurb)}</p>
  <p>${escape(d.why)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} &rarr;</a></p>
  <p class="note">Prices change fast during Black Friday — the store page is the final word. This price was read on ${day(d.checked)} in ${escape(d.source)}.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
