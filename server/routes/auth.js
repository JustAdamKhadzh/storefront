const router = require("express").Router();
const { rateLimit } = require("../lib/rateLimit");

// Brute-force protection: cap login attempts per key.
router.post("/login", rateLimit({ max: 5, windowMs: 60000 }), (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "missing creds" });
  // TODO: real auth
  res.json({ token: "tok_" + username });
});

module.exports = router;
