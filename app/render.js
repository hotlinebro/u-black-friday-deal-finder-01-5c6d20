// Rendering: turns the deal list into cards, the compare tables and the
// single-deal view. No prices are written here — every number comes from
// deals.js through verdict.js, so a card can never disagree with its data.

import { DEALS, COMPARED, CHECKED_LABEL } from "./deals.js";
import { discountPct, savings, money, verdictOf, checkedLabel } from "./verdict.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const emptyNote = document.getElementById("empty-note");

function verdictBadge(deal) {
  const v = verdictOf(deal);
  return `<span class="verdict verdict-${deal.verdict}" title="${v.hint}">${v.label}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store">${deal.store}</span>
      <span class="category">${deal.category}</span>
    </div>
    <h3 class="card-title"><a href="#/deal/${deal.id}">${deal.title}</a></h3>
    <p class="prices">
      <span class="sale">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="pct">−${pct}%</span>
    </p>
    <p class="saved">You save ${money(savings(deal))}</p>
    <p class="verdict-row">${verdictBadge(deal)}</p>
    <p class="evidence">${deal.note}</p>
    <p class="checked">Checked ${checkedLabel(deal.checked)} · Source: ${deal.source}</p>
    <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

export function renderDeals(list) {
  grid.innerHTML = list.map(dealCard).join("");
  countLine.textContent = list.length === DEALS.length
    ? `${list.length} deals · all stores`
    : `${list.length} of ${DEALS.length} deals`;
  emptyNote.hidden = list.length !== 0;
}

export function renderStats() {
  const totalSaved = DEALS.reduce((s, d) => s + savings(d), 0);
  const avgPct = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / DEALS.length);
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  const stores = new Set(DEALS.map((d) => d.store)).size;
  document.getElementById("stat-deals").textContent = DEALS.length;
  document.getElementById("stat-avg").textContent = avgPct + "%";
  document.getElementById("stat-saved").textContent = money(totalSaved);
  document.getElementById("stat-lows").textContent = newLows;
  document.getElementById("stat-stores").textContent = stores;
  document.getElementById("checked-line").textContent =
    `Prices checked ${CHECKED_LABEL} · Black Friday 27 Nov – Cyber Monday 30 Nov 2026`;
}

export function renderCompare() {
  const host = document.getElementById("compare-list");
  host.innerHTML = COMPARED.map((group) => {
    const best = Math.min(...group.rows.map((r) => r.price));
    const rows = group.rows.map((r) => `<tr class="${r.price === best ? "best-row" : ""}">
      <td>${r.store}</td>
      <td class="num">${money(r.price)}</td>
      <td>${r.price === best ? "★ Best price" : ""}</td>
      <td><a href="${r.url}" target="_blank" rel="noopener">View ↗</a></td>
    </tr>`).join("");
    return `<div class="compare-block">
      <h3>${group.title}</h3>
      <table class="compare-table">
        <thead><tr><th>Store</th><th>Price</th><th></th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="compare-note">${group.note}</p>
    </div>`;
  }).join("");
}

export function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  const view = document.getElementById("detail-view");
  const list = document.getElementById("list-view");
  if (!deal) {
    view.hidden = true;
    list.hidden = false;
    return;
  }
  const pct = discountPct(deal);
  const v = verdictOf(deal);
  view.innerHTML = `<a class="back" href="#/">← All deals</a>
    <article class="detail-card">
      <div class="card-top">
        <span class="store">${deal.store}</span>
        <span class="category">${deal.category}</span>
      </div>
      <h2>${deal.title}</h2>
      <p class="prices big">
        <span class="sale">${money(deal.price)}</span>
        <span class="was">${money(deal.was)}</span>
        <span class="pct">−${pct}%</span>
      </p>
      <p class="saved big">You save ${money(savings(deal))} off the usual price of ${money(deal.was)}.</p>
      <p class="verdict-row">${verdictBadge(deal)} <span class="verdict-hint">${v.hint}.</span></p>
      <h3>Is it really a deal?</h3>
      <p class="evidence big">${deal.note}</p>
      <h3>Price check</h3>
      <p class="checked big">Checked ${checkedLabel(deal.checked)}.<br>Source: ${deal.source} — a deals roundup that names ${deal.store} for this price.</p>
      <a class="buy big" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
      <p class="fineprint">Prices can change or sell out. Always confirm the price on the store page before you buy.</p>
    </article>`;
  view.hidden = false;
  list.hidden = true;
  window.scrollTo(0, 0);
}

export function showList() {
  document.getElementById("detail-view").hidden = true;
  document.getElementById("list-view").hidden = false;
}
