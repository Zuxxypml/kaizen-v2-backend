# kaizen-v2-backend

Kaizen Brand backend for products, collections, banners, auth, delivery prices, webhooks and order notifications.

## Run

```bash
npm install
npm start
# or, for development:
npm run dev
```

## Environment

Create a local `.env` (git-ignored, never commit secrets) with:

```bash
PORT=
MONGO_URL=
CLOUD_NAME=
API_KEY=
API_SECRET=
```

Additional variables may be required by controllers/services (mail, payments, auth) — check `process.env` usage before deploying.

## Structure

- `server.js` — Express app entry point
- `routes/` — API routes
- `controllers/` — request handlers
- `models/` — Mongoose models
- `middleware/` — auth and shared middleware
- `services/` — external service helpers

## Cleanup branch

Branch `snug` contains safe cleanup/documentation only, paired with the frontend rack prototype in `kaizen-brand-v2`.
