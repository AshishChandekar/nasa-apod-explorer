# Backend (NASA APOD proxy)

1. Copy `.env.example` to `.env` and set your `NASA_API_KEY`.
2. Install: `npm install`
3. Run: `npm run dev` (requires nodemon) or `npm start`
4. API endpoints:
   - GET /api/apod/today
   - GET /api/apod?date=YYYY-MM-DD
   - GET /api/apod/range?start=YYYY-MM-DD&end=YYYY-MM-DD

Notes: the server caches responses using LRU + TTL. Configure with `.env`.
