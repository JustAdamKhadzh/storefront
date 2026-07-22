const router = require("express").Router();
const payments = require("../services/payments");

const orders = new Map();

// POST /checkout  -> create a pending order
router.post("/", (req, res) => {
  const { cartId, amount, currency = "USD" } = req.body || {};
  if (!cartId) return res.status(400).json({ error: "cartId required" });
  const order = { id: "ord_" + cartId, cartId, amount, currency, status: "pending" };
  orders.set(order.id, order);
  res.status(201).json(order);
});

// POST /checkout/:id/confirm -> charge the card
// NOTE: no dedupe — a retried/duplicated request charges the card twice.
router.post("/:id/confirm", async (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) return res.status(404).json({ error: "order not found" });

  const charge = await payments.chargeCard({
    amount: order.amount,
    currency: order.currency,
    source: req.body?.source,
  });

  order.status = "paid";
  order.chargeId = charge.id;
  res.json(order);
});

module.exports = { router, orders };
module.exports = router;
