// Ukázkový (výukový) projekt: server pouze zobrazuje statické stránky.
// Příjem poptávek (/api/contact, /api/calculate), e-maily a Telegram byly odstraněny 12. 11. 2026.
const express = require('express');

// Pages use inline scripts/styles, Google Fonts and Unsplash images only.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://images.unsplash.com",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'Content-Security-Policy': CSP,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'DENY',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  });
  next();
});
app.use(express.static('public', { dotfiles: 'deny' }));

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`✅ House Fix Brno (demo) — http://localhost:${PORT}`));
}
module.exports = app;
