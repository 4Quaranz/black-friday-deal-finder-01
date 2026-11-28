// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page, so a deal's text can never break the markup.

import { discountOf, savedOf } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const VERDICTS = {
  'new-low': { label: 'NEW LOW', cls: 'v-low', hint: 'Lowest price tracked' },
  strong: { label: 'STRONG PRICE', cls: 'v-strong', hint: 'Deep, genuine cut' },
  routine: { label: 'ROUTINE SALE', cls: 'v-routine', hint: 'Real cut, soft list price' },
};

export function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict ${v.cls}" title="${escape(v.hint)}">${v.label}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="prices"><span class="now">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${discountOf(d)}% off</span></p>
  <p class="save">You save ${usd(savedOf(d))}</p>
  <p>${verdictBadge(d)}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="meta">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p class="cta"><a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function filterBar(deals, state, total) {
  const cats = ['All', 'Audio', 'Wearables', 'Laptops', 'Tablets', 'TVs', 'Smart home', 'Home', 'Kitchen', 'Fashion'];
  const stores = ['All', 'Amazon', 'Best Buy', 'Walmart', 'Target', 'Kate Spade Outlet'];
  const chips = cats.map((c) => `<button type="button" class="chip${state.category === c ? ' on' : ''}" data-cat="${escape(c)}">${escape(c)}</button>`).join('');
  const storeOpts = stores.map((s) => `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${escape(s)}</option>`).join('');
  const offOpts = [[0, 'Any discount'], [25, '25% off or more'], [40, '40% off or more'], [50, '50% off or more']]
    .map(([v, l]) => `<option value="${v}"${state.minOff === v ? ' selected' : ''}>${l}</option>`).join('');
  const sortOpts = [['discount', 'Biggest discount'], ['saved', 'Biggest $ saving'], ['new-low', 'New lows first'], ['price-asc', 'Lowest price'], ['price-desc', 'Highest price']]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${l}</option>`).join('');
  return `<section class="filters" aria-label="Search and filters">
  <label class="search">Search deals <input id="q" type="search" placeholder="Try &quot;airpods&quot;, &quot;TV&quot;, &quot;vacuum&quot;&hellip;" value="${escape(state.q)}"></label>
  <div class="chips" role="group" aria-label="Category">${chips}</div>
  <div class="controls">
    <label>Store <select id="store">${storeOpts}</select></label>
    <label>Discount <select id="minoff">${offOpts}</select></label>
    <label>Sort by <select id="sort">${sortOpts}</select></label>
    <label class="lows"><input id="lows" type="checkbox"${state.newLowsOnly ? ' checked' : ''}> New lows only</label>
  </div>
  <p class="count" id="count">Showing ${deals.length} of ${total} deals</p>
</section>`;
}

export function statsBar(deals) {
  const lows = deals.filter((d) => d.verdict === 'new-low').length;
  const saved = deals.reduce((sum, d) => sum + savedOf(d), 0);
  const best = deals.slice().sort((a, b) => discountOf(b) - discountOf(a))[0];
  return `<section class="stats" aria-label="Board summary">
  <div><strong>${deals.length}</strong><span>deals checked</span></div>
  <div><strong>${lows}</strong><span>new lows</span></div>
  <div><strong>${usd(saved)}</strong><span>total savings</span></div>
  <div><strong>${discountOf(best)}% off</strong><span>deepest cut: ${escape(best.title)}</span></div>
</section>`;
}

export function listPage(shown, state, total, all) {
  const cards = shown.length === 0
    ? '<p class="empty">No deal matches those filters. Clear the search or lower the discount to see the full board.</p>'
    : `<div class="grid">${shown.map(dealCard).join('')}</div>`;
  return `<h1>Black Friday deal finder</h1>
<p class="lede">Real Black Friday and Cyber Monday deals, each checked at its store or in a deals source that names the store. Every price below was read on <strong>28 Nov 2026</strong> — and every card says whether the deal is really a deal.</p>
${statsBar(all)}
${filterBar(shown, state, total)}
${cards}`;
}

export function dealPage(d) {
  const v = VERDICTS[d.verdict];
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="now">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${discountOf(d)}% off</span></p>
  <p class="save">You save ${usd(savedOf(d))} off the usual price.</p>
  <p>${verdictBadge(d)} <span class="verdict-hint">${escape(v.hint)}</span></p>
  <h2>Is it really a deal?</h2>
  <p>${escape(d.evidence)}</p>
  ${d.note ? `<p class="note">${escape(d.note)}</p>` : ''}
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${discountOf(d)}% off (${usd(savedOf(d))} saved)</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="cta"><a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
