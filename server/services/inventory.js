// Stock reservation, now behind a small class so we can swap the backing store.
class InventoryService {
  constructor(initial = { "sku-1": 10, "sku-2": 3 }) {
    this.stock = new Map(Object.entries(initial));
  }
  reserve(sku, qty) {
    const have = this.stock.get(sku) || 0;
    if (have < qty) return { ok: false, reason: "insufficient" };
    this.stock.set(sku, have - qty);
    return { ok: true, remaining: this.stock.get(sku) };
  }
  release(sku, qty) {
    this.stock.set(sku, (this.stock.get(sku) || 0) + qty);
  }
}

module.exports = { InventoryService };
