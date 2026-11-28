// Deal math and the honesty verdict: everything the cards show about a
// price is computed here from the deal's two prices, never typed by hand,
// so the discount on a card always matches its two prices.

export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savings(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// The four verdicts, in the order a shopper should trust them.
export const VERDICTS = {
  "new-low": { rank: 4, label: "New low", hint: "Lowest price seen this season" },
  strong: { rank: 3, label: "Strong price", hint: "Deep cut, well below the usual sale" },
  routine: { rank: 2, label: "Routine sale", hint: "The usual holiday cut, seen before" },
  "inflated-list": { rank: 1, label: "Inflated list", hint: "List price looks padded — judge the sale price, not the % off" },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] ?? VERDICTS.routine;
}

// One number for "best deals first": a new low beats a strong price, a big
// percentage beats a small one, and a big dollar saving breaks ties.
export function dealScore(deal) {
  return verdictOf(deal).rank * 1000 + discountPct(deal) * 10 + Math.min(99, Math.round(savings(deal) / 10));
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toUTCString().slice(5, 22) + " UTC";
}
