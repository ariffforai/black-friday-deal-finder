// DealBeacon finder: renders the deal list, filters, sorting and deal pages.
// Reads hash routes: "#/" (all deals), "#/category/<name>", "#/deal/<id>".

import { CHECKED_ON, DEALS, CATEGORIES, STORES, discountPct, saving, VERDICT_LABELS } from "./deals.js";

const grid = document.getElementById("deal-grid");
const detail = document.getElementById("detail");
const countEl = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const chipsEl = document.getElementById("chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const statsEl = document.getElementById("stats");

let activeCategory = "All";

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function verdictBadge(deal) {
  return `<span class="badge badge-${deal.verdict}">${VERDICT_LABELS[deal.verdict]}</span>`;
}

function dealCard(deal) {
  const pct = discountPct(deal);
  const save = saving(deal);
  return `<article class="deal-card">
    <div class="deal-top">
      <span class="deal-cat">${deal.category}</span>
      <span class="deal-store">${deal.store}</span>
    </div>
    <h3 class="deal-name"><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <p class="deal-blurb">${deal.blurb}</p>
    <div class="price-row">
      <span class="price-now">${money(deal.sale)}</span>
      <span class="price-was">${money(deal.usual)}</span>
      <span class="price-off">${pct}% off</span>
      <span class="price-save">Save ${money(save)}</span>
    </div>
    <p>${verdictBadge(deal)}</p>
    <p class="verdict-evidence">${deal.evidence}</p>
    ${deal.alsoAt ? `<p class="deal-also">${deal.alsoAt}</p>` : ""}
    <p class="deal-meta">Price checked ${CHECKED_ON} · Source: <a href="${deal.sourceUrl}" target="_blank" rel="noopener">${deal.source}</a></p>
    <a class="store-link" href="${deal.storeUrl}" target="_blank" rel="noopener">View at ${deal.store} →</a>
  </article>`;
}

function applyFilters(list) {
  const q = searchInput.value.trim().toLowerCase();
  const store = storeSelect.value;
  const minPct = Number(discountSelect.value);
  return list.filter((deal) => {
    if (activeCategory !== "All" && deal.category !== activeCategory) return false;
    if (store !== "All stores" && deal.store !== store) return false;
    if (discountPct(deal) < minPct) return false;
    if (q && !(deal.name + " " + deal.category + " " + deal.store).toLowerCase().includes(q)) return false;
    return true;
  });
}

function applySort(list) {
  const mode = sortSelect.value;
  const sorted = [...list];
  if (mode === "discount") sorted.sort((a, b) => discountPct(b) - discountPct(a));
  if (mode === "saving") sorted.sort((a, b) => saving(b) - saving(a));
  if (mode === "price") sorted.sort((a, b) => a.sale - b.sale);
  if (mode === "newlow") {
    const rank = { "new-low": 0, "strong": 1, "routine": 2 };
    sorted.sort((a, b) => rank[a.verdict] - rank[b.verdict] || discountPct(b) - discountPct(a));
  }
  return sorted;
}

function renderStats() {
  const pcts = DEALS.map(discountPct);
  const avg = Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
  const biggest = Math.max(...DEALS.map(saving));
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  statsEl.innerHTML = `
    <div class="stat"><b>${DEALS.length}</b><span>Deals checked today</span></div>
    <div class="stat"><b>${avg}%</b><span>Average discount</span></div>
    <div class="stat"><b>$${Math.round(biggest)}</b><span>Biggest single saving</span></div>
    <div class="stat"><b>${newLows}</b><span>New all-time lows</span></div>`;
}

function renderList() {
  detail.hidden = true;
  grid.hidden = false;
  const list = applySort(applyFilters(DEALS));
  countEl.textContent = list.length === DEALS.length
    ? `Showing all ${list.length} deals — sorted by ${sortSelect.selectedOptions[0].textContent.toLowerCase()}.`
    : `Showing ${list.length} of ${DEALS.length} deals.`;
  grid.innerHTML = list.length
    ? list.map(dealCard).join("")
    : `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) { renderList(); return; }
  grid.hidden = true;
  detail.hidden = false;
  countEl.textContent = "";
  const pct = discountPct(deal);
  detail.innerHTML = `
    <a class="back" href="#/">← Back to all deals</a>
    <h2>${deal.name}</h2>
    <p><span class="deal-store">${deal.store}</span> <span class="deal-cat">${deal.category}</span></p>
    <p>${deal.blurb}</p>
    <div class="price-row">
      <span class="price-now">${money(deal.sale)}</span>
      <span class="price-was">${money(deal.usual)}</span>
      <span class="price-off">${pct}% off</span>
      <span class="price-save">Save ${money(saving(deal))}</span>
    </div>
    <p>${verdictBadge(deal)} — ${deal.evidence}</p>
    ${deal.alsoAt ? `<p class="deal-also">${deal.alsoAt}</p>` : ""}
    <p class="deal-meta">Price checked ${CHECKED_ON} · Source: <a href="${deal.sourceUrl}" target="_blank" rel="noopener">${deal.source}</a></p>
    <p><a class="store-link" href="${deal.storeUrl}" target="_blank" rel="noopener">View at ${deal.store} →</a></p>`;
  window.scrollTo(0, 0);
}

function renderRoute() {
  const hash = location.hash || "#/";
  const categoryMatch = hash.match(/^#\/category\/(.+)$/);
  const dealMatch = hash.match(/^#\/deal\/(.+)$/);
  if (dealMatch) {
    renderDetail(decodeURIComponent(dealMatch[1]));
    return;
  }
  if (categoryMatch) {
    const name = decodeURIComponent(categoryMatch[1]);
    if (CATEGORIES.includes(name)) activeCategory = name;
  } else {
    activeCategory = "All";
  }
  syncChips();
  renderList();
}

function buildChips() {
  chipsEl.innerHTML = "";
  for (const name of CATEGORIES) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = name;
    button.setAttribute("aria-pressed", name === activeCategory ? "true" : "false");
    button.addEventListener("click", () => {
      activeCategory = name;
      location.hash = name === "All" ? "#/" : "#/category/" + encodeURIComponent(name);
    });
    chipsEl.appendChild(button);
  }
}

function syncChips() {
  for (const button of chipsEl.children) {
    button.setAttribute("aria-pressed", button.textContent === activeCategory ? "true" : "false");
  }
}

function buildStoreOptions() {
  for (const store of STORES) {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store;
    storeSelect.appendChild(option);
  }
}

searchInput.addEventListener("input", renderList);
storeSelect.addEventListener("change", renderList);
discountSelect.addEventListener("change", renderList);
sortSelect.addEventListener("change", renderList);
window.addEventListener("hashchange", renderRoute);

renderStats();
buildChips();
buildStoreOptions();
renderRoute();
