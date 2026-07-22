const router = require("express").Router();

// Provider posts payment lifecycle events here.
// UC-2 target: "where is the payment webhook handled?"
async function handlePaymentWebhook(event) {
  switch (event.type) {
    case "payment.succeeded":
      return { handled: true, orderId: event.data.orderId };
    case "payment.failed":
      return { handled: true, orderId: event.data.orderId, retry: true };
    default:
      return { handled: false };
  }
}

router.post("/payments", async (req, res) => {
  const result = await handlePaymentWebhook(req.body || {});
  res.status(result.handled ? 200 : 202).json(result);
});

module.exports = router;
module.exports.handlePaymentWebhook = handlePaymentWebhook;
