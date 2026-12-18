// CORS for the Android app (Capacitor serves it from https://localhost on the phone).
// The website itself is same-origin and needs none of this.
const APP_ORIGINS = new Set(['https://localhost', 'capacitor://localhost', 'http://localhost']);

export const isAppOrigin = (origin) => APP_ORIGINS.has(String(origin || ''));

/** Sets CORS headers for the app; returns true if the request was a preflight (already answered). */
export function handleCors(req, res) {
  const origin = req.headers.origin;
  if (isAppOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return true;
  }
  return false;
}
