const BASE = import.meta.env.VITE_API_URL || "/";

export async function createOrder(cartId, amount) {
  const r = await fetch(BASE + "checkout", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ cartId, amount }),
  });
  return r.json();
}

export async function confirmOrder(orderId, source) {
  const r = await fetch(BASE + "checkout/" + orderId + "/confirm", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ source }),
  });
  return r.json();
}
