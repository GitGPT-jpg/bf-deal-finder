// DealHound: a Black Friday deal finder. The deals are in data.js, so the site needs no
// network to show them; each deal links out to its store.
//
//   #/            the board, with search, category/store/discount/verdict filters and sorting
//   #/deal/<id>   one deal, with its verdict and evidence
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals, CATEGORIES, STORES } from './data.js';
import { deal, list, missing, cards, percentOff, save } from './views.js';

const app = document.getElementById('app');

const VERDICT_RANK = { 'new-low': 0, strong: 1, good: 2, routine: 3 };

function applyFilters() {
  const q = (document.getElementById('q')?.value ?? '').trim().toLowerCase();
  const cats = [...document.querySelectorAll('#cat-chips input:checked')].map((el) => el.value);
  const stores = [...document.querySelectorAll('#store-chips input:checked')].map((el) => el.value);
  const minOff = Number(document.getElementById('min-off')?.value ?? 0);
  const verdict = document.getElementById('verdict')?.value ?? '';
  const sort = document.getElementById('sort')?.value ?? 'off';

  let shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (cats.length && !cats.includes(d.category)) return false;
    if (stores.length && !stores.includes(d.store)) return false;
    if (percentOff(d) < minOff) return false;
    if (verdict && VERDICT_RANK[d.verdict] > VERDICT_RANK[verdict]) return false;
    return true;
  });

  shown = [...shown].sort((a, b) => {
    if (sort === 'off') return percentOff(b) - percentOff(a) || save(b) - save(a);
    if (sort === 'save') return save(b) - save(a);
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  const results = document.getElementById('results');
  if (results) results.innerHTML = cards(shown);
  const count = document.getElementById('count');
  if (count) count.textContent = `${shown.length} of ${deals.length} deals`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealHound`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'DealHound — Black Friday deals, checked';
    app.innerHTML = list(deals, { categories: CATEGORIES, stores: STORES });
    document.getElementById('q').addEventListener('input', applyFilters);
    document.querySelectorAll('#cat-chips input, #store-chips input').forEach((el) => el.addEventListener('change', applyFilters));
    document.getElementById('min-off').addEventListener('change', applyFilters);
    document.getElementById('verdict').addEventListener('change', applyFilters);
    document.getElementById('sort').addEventListener('change', applyFilters);
    applyFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
