import { useState } from "react";
import { createOrder, confirmOrder } from "./api";

export default function CheckoutForm({ cartId, amount }) {
  const [status, setStatus] = useState("idle");

  async function pay() {
    setStatus("processing");
    const order = await createOrder(cartId, amount);
    const paid = await confirmOrder(order.id, "tok_test");
    setStatus(paid.status === "paid" ? "done" : "error");
  }

  return (
    <button disabled={status === "processing"} onClick={pay}>
      Pay ${amount} ({status})
    </button>
  );
}
