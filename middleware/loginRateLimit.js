// Simple in-memory login rate limiter: max 10 attempts per 15 minutes
// per IP + email. No new dependency. Resets on server restart, which is
// acceptable for a single-instance admin login.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;
const attempts = new Map();

export const loginRateLimit = (req, res, next) => {
  const email = (req.body?.email || "").toLowerCase();
  const key = `${req.ip}:${email}`;
  const now = Date.now();
  const record = attempts.get(key);

  if (!record || now - record.firstAttempt > WINDOW_MS) {
    attempts.set(key, { count: 1, firstAttempt: now });
    return next();
  }

  record.count += 1;
  if (record.count > MAX_ATTEMPTS) {
    return res
      .status(429)
      .json({ error: "Too many login attempts. Try again later." });
  }
  return next();
};
