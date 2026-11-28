// Wiring: search, filters, sorting and the hash route. Reads the deal list
// from deals.js, asks verdict.js for the ordering, and asks render.js to
// draw. Nothing here holds a price.
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its verdict and price check
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { DEALS } from "./deals.js";
import { discountPct, savings, dealScore } from "./verdict.js";
import { renderDeals, renderStats, renderCompare, renderDetail, showList } from "./render.js";

const searchBox = document.getElementById("search");
const categorySel = document.getElementById("category");
const storeSel = document.getElementById("store");
const discountSel = document.getElementById("discount");
const sortSel = document.getElementById("sort");

const SORTS = {
  best: (a, b) => dealScore(b) - dealScore(a),
  discount: (a, b) => discountPct(b) - discountPct(a),
  saving: (a, b) => savings(b) - savings(a),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

function fillSelect(select, values) {
  for (const v of values) {
    const option = document.createElement("option");
    option.value = v;
    option.textContent = v;
    select.appendChild(option);
  }
}

function currentFilters() {
  return {
    q: searchBox.value.trim().toLowerCase(),
    category: categorySel.value,
    store: storeSel.value,
    minDiscount: Number(discountSel.value),
    sort: sortSel.value,
  };
}

function applyFilters() {
  window.__shotReady = false;
  const f = currentFilters();
  let list = DEALS.filter((d) => {
    if (f.category !== "all" && d.category !== f.category) return false;
    if (f.store !== "all" && d.store !== f.store) return false;
    if (discountPct(d) < f.minDiscount) return false;
    if (f.q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(f.q)) return false;
    return true;
  });
  list = [...list].sort(SORTS[f.sort] ?? SORTS.best);
  renderDeals(list);
  window.__shotReady = true;
}

function readInitialState() {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) searchBox.value = params.get("q");
  if (params.get("cat")) categorySel.value = params.get("cat");
  if (params.get("store")) storeSel.value = params.get("store");
  if (params.get("min")) discountSel.value = params.get("min");
  if (params.get("sort")) sortSel.value = params.get("sort");
}

function route() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    renderDetail(match[1]);
  } else {
    showList();
  }
  window.__shotReady = true;
}

fillSelect(categorySel, [...new Set(DEALS.map((d) => d.category))].sort());
fillSelect(storeSel, [...new Set(DEALS.map((d) => d.store))].sort());

for (const el of [searchBox, categorySel, storeSel, discountSel, sortSel]) {
  el.addEventListener("input", applyFilters);
  el.addEventListener("change", applyFilters);
}
window.addEventListener("hashchange", route);

readInitialState();
renderStats();
renderCompare();
applyFilters();
route();
