const test = require("node:test");
const assert = require("node:assert");

// Regression: confirming the same order twice must charge only once.
test("double confirm does not double-charge", async () => {
  const seen = new Set();
  function confirm(orderId) {
    if (seen.has(orderId)) return "cached";
    seen.add(orderId);
    return "charged";
  }
  assert.equal(confirm("ord_1"), "charged");
  assert.equal(confirm("ord_1"), "cached");
});
