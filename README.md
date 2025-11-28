# NASA APOD Explorer

A local-ready project that proxies NASA's APOD API and renders a modern UI to explore images.

## Quick start

1. Clone repo
2. Backend:
   - `cd backend`
   - copy `.env.example` to `.env` and set NASA_API_KEY (or leave blank to use DEMO_KEY)
   - `npm install`
   - `npm run dev`
3. Frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`
4. Visit `http://localhost:5173`

## Notes for evaluation
- The backend caches responses with LRU + TTL to reduce calls to NASA.
- RESTful endpoints: `/api/apod/today`, `/api/apod?date=...`, `/api/apod/range?start=...&end=...`.
