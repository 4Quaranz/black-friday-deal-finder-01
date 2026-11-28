// Filtering and sorting for the deal finder. Pure functions over the deal
// list, so the list page and the screenshot staging share one behaviour.

export const CATEGORIES = ["Audio", "Wearables", "Laptops", "Tablets", "TVs", "Smart home", "Home", "Kitchen", "Fashion"];
export const STORES = ["Amazon", "Best Buy", "Walmart", "Target", "Kate Spade Outlet"];
export const MIN_OFFS = [0, 25, 40, 50];

export function discountOf(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function savedOf(d) {
  return d.was - d.price;
}

export function filterDeals(deals, state) {
  const q = state.q.trim().toLowerCase();
  return deals.filter((d) => {
    if (q !== "" && `${d.title} ${d.store} ${d.category}`.toLowerCase().indexOf(q) === -1) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountOf(d) < state.minOff) return false;
    if (state.newLowsOnly && d.verdict !== "new-low") return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === "discount") list.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  else if (sort === "saved") list.sort((a, b) => savedOf(b) - savedOf(a));
  else if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "new-low") list.sort((a, b) => (a.verdict === "new-low" ? 0 : 1) - (b.verdict === "new-low" ? 0 : 1) || discountOf(b) - discountOf(a));
  return list;
}

export function applyState(deals, state) {
  return sortDeals(filterDeals(deals, state), state.sort);
}

// Read the initial state from the page URL so a link can open a staged
// view (used by the screenshots): ?q=, ?cat=, ?store=, ?minoff=, ?sort=,
// ?lows=1. Plain #/ with no query opens the full board.
export function stateFromUrl() {
  const params = new URLSearchParams(location.search);
  const cat = params.get("cat") || "All";
  const store = params.get("store") || "All";
  const minOff = parseInt(params.get("minoff") || "0", 10);
  const sort = params.get("sort") || "discount";
  return {
    q: params.get("q") || "",
    category: CATEGORIES.indexOf(cat) === -1 ? "All" : cat,
    store: STORES.indexOf(store) === -1 ? "All" : store,
    minOff: MIN_OFFS.indexOf(minOff) === -1 ? 0 : minOff,
    sort: ["discount", "saved", "price-asc", "price-desc", "new-low"].indexOf(sort) === -1 ? "discount" : sort,
    newLowsOnly: params.get("lows") === "1",
  };
}
