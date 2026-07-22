const express = require("express");
const checkout = require("./routes/checkout");
const webhooks = require("./routes/webhooks");

const app = express();
app.use(express.json());

app.use("/checkout", checkout);
app.use("/webhooks", webhooks);

app.get("/health", (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`storefront listening on ${port}`));

module.exports = app;
