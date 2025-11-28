require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { createCache } = require('./lib/cache');
const { createApodRouter } = require('./routes/apod');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' })); // frontend default Vite URL

const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 });
app.use(limiter);

const cacheMax = parseInt(process.env.CACHE_MAX_ITEMS || '200', 10);
const cacheTtlSec = parseInt(process.env.CACHE_TTL_SECONDS || String(24 * 3600), 10);
const cache = createCache({ max: cacheMax, ttl: cacheTtlSec * 1000 });

const nasaApiKey = process.env.NASA_API_KEY || 'DEMO_KEY';
if (nasaApiKey === 'DEMO_KEY') {
  console.warn('NO NASA_API_KEY configured — using DEMO_KEY (rate-limited)');
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/apod', createApodRouter({ cache, nasaApiKey }));

app.listen(PORT, () => console.log(`APOD backend listening on http://localhost:${PORT}`));
