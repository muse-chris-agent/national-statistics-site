// America by the Numbers — hash router and shared render helpers.
import { renderOverview, renderEconomy, renderPeople, renderWork, renderStates } from './views.js';

const ROUTES = {
  '': renderOverview,
  economy: renderEconomy,
  people: renderPeople,
  work: renderWork,
  states: renderStates,
};

export function fmt(n) {
  return n.toLocaleString('en-US');
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Horizontal-free vertical bar chart: values scaled to the largest one.
export function barChart(rows, getValue, getLabel, getTitle) {
  const max = Math.max(...rows.map(getValue));
  const cols = rows
    .map((r) => {
      const v = getValue(r);
      const h = Math.max(4, Math.round((v / max) * 100));
      return `<div class="bar-col"><span class="bar-val">${esc(getTitle(r))}</span><div class="bar" style="height:${h}%"></div><span class="bar-lab">${esc(getLabel(r))}</span></div>`;
    })
    .join('');
  return `<div class="bars" role="img" aria-label="Bar chart">${cols}</div>`;
}

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const render = ROUTES[hash] || ROUTES[''];
  document.getElementById('view').innerHTML = render();
  document.querySelectorAll('.topnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === hash);
  });
  window.scrollTo(0, 0);
}

// The states table sorts itself: clicking a header re-renders it in place.
window.sortStates = function (key) {
  const body = document.querySelector('#states-body');
  if (!body) return;
  const rows = Array.from(body.querySelectorAll('tr'));
  const dir = body.dataset.sortKey === key && body.dataset.sortDir === 'asc' ? 'desc' : 'asc';
  body.dataset.sortKey = key;
  body.dataset.sortDir = dir;
  const idx = { state: 0, pop: 1, income: 2, share: 3 }[key];
  rows.sort((a, b) => {
    const av = a.children[idx].dataset.v;
    const bv = b.children[idx].dataset.v;
    const cmp = isNaN(Number(av)) || isNaN(Number(bv)) ? av.localeCompare(bv) : Number(av) - Number(bv);
    return dir === 'asc' ? cmp : -cmp;
  });
  rows.forEach((r) => body.appendChild(r));
};

// The economy year toggle re-renders the GDP chart for the chosen year.
window.pickYear = function (year) {
  document.querySelectorAll('#year-toggle button').forEach((b) => {
    b.setAttribute('aria-pressed', String(Number(b.dataset.year) === Number(year)));
  });
  const chart = document.getElementById('gdp-chart');
  if (chart) chart.innerHTML = window.__gdpChart(Number(year));
};

window.addEventListener('hashchange', route);
route();
