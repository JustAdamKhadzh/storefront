// Thin wrapper around the payment provider SDK.
const gateway = {
  // pretend this hits Stripe/Adyen
  async charge({ amount, currency, source }) {
    return { id: "ch_" + Math.round(amount) + "_" + currency, amount, currency };
  },
};

async function chargeCard({ amount, currency, source }) {
  if (!amount || amount <= 0) throw new Error("amount must be positive");
  return gateway.charge({ amount, currency, source });
}

async function refund(chargeId) {
  return { id: "re_" + chargeId, status: "refunded" };
}

module.exports = { chargeCard, refund };
