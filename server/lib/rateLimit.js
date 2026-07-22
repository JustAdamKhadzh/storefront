// Simple in-memory token-bucket limiter (per key, e.g. IP or username).
function rateLimit({ max = 5, windowMs = 60000 } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const key = req.ip || req.body?.username || "anon";
    const now = Date.now();
    const rec = hits.get(key) || { count: 0, reset: now + windowMs };
    if (now > rec.reset) { rec.count = 0; rec.reset = now + windowMs; }
    rec.count += 1;
    hits.set(key, rec);
    if (rec.count > max) return res.status(429).json({ error: "rate_limited" });
    next();
  };
}
module.exports = { rateLimit };
