// The deal finder: a list page with search and filters, and a page for each
// deal, on hash routes. The deals live in data.js, so the site needs no
// network to show them; each deal links out to its store.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with its verdict and evidence
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { applyState, stateFromUrl } from './filters.js';
import { dealCard, dealPage, listPage, missingPage } from './views.js';

const app = document.getElementById('app');
let state = stateFromUrl();

const EMPTY_HTML = '<p class="empty">No deal matches those filters. Clear the search or lower the discount to see the full board.</p>';

function renderList() {
  const shown = applyState(deals, state);
  document.title = 'Black Friday Deal Finder — real deals, checked 28 Nov 2026';
  app.innerHTML = listPage(shown, state, deals.length, deals);
  const q = document.getElementById('q');
  const count = document.getElementById('count');
  const refresh = () => {
    const next = applyState(deals, state);
    count.textContent = `Showing ${next.length} of ${deals.length} deals`;
    const current = app.querySelector('.grid, .empty');
    if (current) current.outerHTML = next.length === 0 ? EMPTY_HTML : `<div class="grid">${next.map(dealCard).join('')}</div>`;
  };
  q.addEventListener('input', () => { state.q = q.value; refresh(); });
  app.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.category = chip.dataset.cat;
      app.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c === chip));
      refresh();
    });
  });
  document.getElementById('store').addEventListener('change', (e) => { state.store = e.target.value; refresh(); });
  document.getElementById('minoff').addEventListener('change', (e) => { state.minOff = parseInt(e.target.value, 10); refresh(); });
  document.getElementById('sort').addEventListener('change', (e) => { state.sort = e.target.value; refresh(); });
  document.getElementById('lows').addEventListener('change', (e) => { state.newLowsOnly = e.target.checked; refresh(); });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Finder`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
