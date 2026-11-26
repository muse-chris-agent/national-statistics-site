// America by the Numbers — the five section renderers.
import { HEADLINE, GDP_SERIES, POP_SERIES, ECONOMY, PEOPLE, STATES, WORK, SOURCES } from './data.js';
import { fmt, esc, barChart } from './main.js';

function cards(items) {
  return `<div class="cards">${items
    .map(
      (c) => `<div class="card"><div class="label">${esc(c.label)}</div><div class="value">${esc(c.value)}</div><div class="note">${esc(c.note)}</div></div>`,
    )
    .join('')}</div>`;
}

function sourcesList() {
  return `<div class="panel"><h3>Sources</h3><ul class="sources">${SOURCES.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
}

export function renderOverview() {
  return `
  <section>
    <h2>Overview</h2>
    <p class="lede">The United States in 2024, at a glance. Six headline figures, then the five-year
    shape of the country underneath — population and output both climbing out of the pandemic years.</p>
    ${cards(HEADLINE)}
    <div class="panel">
      <h3>Population, 2020–2024</h3>
      <p class="sub">Resident population, millions, July 1 each year — U.S. Census Bureau, Vintage 2025.</p>
      ${barChart(POP_SERIES, (r) => r.pop, (r) => String(r.year), (r) => r.pop.toFixed(1) + 'm')}
    </div>
    <div class="panel">
      <h3>GDP, 2020–2024</h3>
      <p class="sub">Nominal GDP, trillions of current dollars — BEA, NIPA Table 1.1.5.</p>
      ${barChart(GDP_SERIES, (r) => r.gdp, (r) => String(r.year), (r) => '$' + (r.gdp / 1000).toFixed(1) + 'T')}
    </div>
    <div class="callout"><strong>Read it as one story:</strong> output grew every year after 2020 while
    population growth sped up — 0.16% in 2021, 0.96% in 2024 — the fastest year since the 1960s
    in percentage terms is still a long way off, but the direction is steady.</div>
    ${sourcesList()}
  </section>`;
}

function gdpChartFor(year) {
  const row = GDP_SERIES.find((r) => r.year === year) || GDP_SERIES[GDP_SERIES.length - 1];
  const max = Math.max(...GDP_SERIES.map((r) => r.gdp));
  const h = Math.max(4, Math.round((row.gdp / max) * 100));
  return `<div class="bars" role="img" aria-label="GDP in ${row.year}"><div class="bar-col"><span class="bar-val">$${(row.gdp / 1000).toFixed(1)}T</span><div class="bar" style="height:${h}%"></div><span class="bar-lab">${row.year}</span></div></div>
  <p class="sub">Nominal GDP in ${row.year}: $${fmt(row.gdp)} billion. Real growth that year: ${row.realGrowth > 0 ? '+' : ''}${row.realGrowth}%.</p>`;
}

export function renderEconomy() {
  const years = GDP_SERIES.map((r) => r.year);
  // Expose the chart builder so the year toggle in main.js can re-render it.
  window.__gdpChart = gdpChartFor;
  return `
  <section>
    <h2>Economy</h2>
    <p class="lede">The world's largest economy by nominal GDP. Pick a year to see that year's output
    and real growth — the toggle re-renders the chart without reloading the page.</p>
    <div class="toggle" id="year-toggle" role="group" aria-label="Year">
      ${years
        .map(
          (y) =>
            `<button type="button" data-year="${y}" aria-pressed="${y === 2024}" onclick="pickYear(${y})">${y}</button>`,
        )
        .join('')}
    </div>
    <div class="panel">
      <h3>GDP by year</h3>
      <div id="gdp-chart">${gdpChartFor(2024)}</div>
    </div>
    ${cards([
      { label: 'GDP, 2024', value: ECONOMY.gdp, note: ECONOMY.gdpNote },
      { label: 'Real GDP growth', value: ECONOMY.realGrowth, note: '2024, BEA (2026 annual update)' },
      { label: 'GDP per capita', value: ECONOMY.perCapita, note: '2024, BEA' },
      { label: 'Exports', value: ECONOMY.exports, note: ECONOMY.tradeNote },
      { label: 'Imports', value: ECONOMY.imports, note: ECONOMY.tradeNote },
      { label: 'Five-year nominal growth', value: '+37.5%', note: '$21.4T in 2020 to $29.4T in 2024' },
    ])}
    <div class="callout"><strong>Why two GDP numbers?</strong> Nominal GDP counts current prices;
    real growth strips out inflation. In 2024 nominal output rose 5.6% while real output rose 3.0% —
    the gap is the price level rising about 2.6%.</div>
    ${sourcesList()}
  </section>`;
}

export function renderPeople() {
  return `
  <section>
    <h2>People</h2>
    <p class="lede">Who lives in the United States: 340.0 million people, a median age just under 39,
    and about one in seven residents born abroad.</p>
    <div class="panel">
      <h3>Population, 2020–2024</h3>
      <p class="sub">Resident population, millions, July 1 each year — U.S. Census Bureau, Vintage 2025.</p>
      ${barChart(POP_SERIES, (r) => r.pop, (r) => String(r.year), (r) => r.pop.toFixed(1) + 'm')}
    </div>
    <div class="panel"><h3>People in numbers</h3>
      <dl class="kv">
        ${PEOPLE.map((p) => `<div><dt>${esc(p.label)}</dt><dd>${esc(p.value)}</dd></div>`).join('')}
      </dl>
      <p class="sub" style="margin-top:12px">Notes: ${PEOPLE.map((p) => esc(p.note)).join('; ')}.</p>
    </div>
    <div class="callout"><strong>Growth is speeding up:</strong> the country added 3.2 million people
    in the year to July 2024 (+0.96%), the largest annual increase since 2001, driven mostly by
    international migration.</div>
    ${sourcesList()}
  </section>`;
}

export function renderWork() {
  return `
  <section>
    <h2>Work &amp; Income</h2>
    <p class="lede">What Americans earn and how many of them work. The typical household earned
    $80,734 in 2024, and roughly 63 in 100 adults were in the labour force.</p>
    ${cards(WORK.map((w) => ({ label: w.label, value: w.value, note: w.note })))}
    <div class="panel"><h3>Income in context</h3>
      <p class="sub">Median household income is the middle household — half earn more, half earn less.
      Per-capita income divides all personal income by every resident, including children.</p>
      <dl class="kv">
        <div><dt>Median household income</dt><dd>$80,734</dd></div>
        <div><dt>Per-capita income</dt><dd>$44,673</dd></div>
        <div><dt>Unemployment rate</dt><dd>4.1%</dd></div>
        <div><dt>Labour-force participation</dt><dd>63.0%</dd></div>
      </dl>
    </div>
    <div class="callout"><strong>Unemployment at 4.1%</strong> is low by historical standards — the
    2024 average sat near the level economists call full employment, even as the labour force kept
    growing to 174.2 million.</div>
    ${sourcesList()}
  </section>`;
}

export function renderStates() {
  const rows = STATES.map(
    (s) => `<tr>
      <td data-v="${esc(s.state)}">${esc(s.state)}</td>
      <td class="num" data-v="${s.pop}">${fmt(s.pop)}</td>
      <td class="num" data-v="${s.income}">$${fmt(s.income)}</td>
      <td class="num" data-v="${s.share}">${s.share}%</td>
    </tr>`,
  ).join('');
  return `
  <section>
    <h2>States</h2>
    <p class="lede">The five largest states hold 37.7% of the country. Click any column header to
    sort the table — by population, income, or share of the nation.</p>
    <div class="panel">
      <h3>Five largest states, July 1 2024</h3>
      <p class="sub">Population: Census Vintage 2024. Income: median household income in 2024 dollars, Census QuickFacts 2020–2024.</p>
      <table class="data">
        <thead><tr>
          <th class="sortable" onclick="sortStates('state')">State &#8597;</th>
          <th class="num sortable" onclick="sortStates('pop')">Population &#8597;</th>
          <th class="num sortable" onclick="sortStates('income')">Median income &#8597;</th>
          <th class="num sortable" onclick="sortStates('share')">Share of U.S. &#8597;</th>
        </tr></thead>
        <tbody id="states-body" data-sort-key="" data-sort-dir="">${rows}</tbody>
      </table>
    </div>
    <div class="callout"><strong>California alone</strong> holds 39.4 million people — more than
    Canada — while Texas added the most people in 2024, up 562,941 in a single year.</div>
    ${sourcesList()}
  </section>`;
}
