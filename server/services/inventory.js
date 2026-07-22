// Reserves stock for an order. Flat module functions (pre-refactor).
const stock = new Map([["sku-1", 10], ["sku-2", 3]]);

function reserveStock(sku, qty) {
  const have = stock.get(sku) || 0;
  if (have < qty) return { ok: false, reason: "insufficient" };
  stock.set(sku, have - qty);
  return { ok: true, remaining: stock.get(sku) };
}

function releaseStock(sku, qty) {
  stock.set(sku, (stock.get(sku) || 0) + qty);
}

module.exports = { reserveStock, releaseStock };
