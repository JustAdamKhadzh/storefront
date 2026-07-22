// Placeholder — real limiter arrives in feat/rate-limit-login.
function rateLimit() {
  return (_req, _res, next) => next();
}
module.exports = { rateLimit };
