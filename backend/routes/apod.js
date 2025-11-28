const express = require('express');
const axios = require('axios');

function createApodRouter({ cache, nasaApiKey }) {
  const router = express.Router();

  const NASA_BASE = 'https://api.nasa.gov/planetary/apod';

  async function fetchFromNasa(params) {
    const key = `${NASA_BASE}?${new URLSearchParams(params).toString()}`;
    const cached = cache.get(key);
    if (cached) return cached;

    const res = await axios.get(NASA_BASE, { params });
    cache.set(key, res.data);
    return res.data;
  }

  // Today's APOD
  router.get('/today', async (req, res) => {
    try {
      const params = { api_key: nasaApiKey };
      const data = await fetchFromNasa(params);
      res.json(data);
    } catch (err) {
      console.error(err?.response?.data || err.message);
      res.status(502).json({ error: 'Failed to fetch APOD' });
    }
  });

  // Single date
  router.get('/', async (req, res) => {
    try {
      const { date } = req.query;
      const params = { api_key: nasaApiKey };
      if (date) params.date = date;
      const data = await fetchFromNasa(params);
      res.json(data);
    } catch (err) {
      console.error(err?.response?.data || err.message);
      res.status(502).json({ error: 'Failed to fetch APOD' });
    }
  });

  // Range endpoint: returns array for gallery
  router.get('/range', async (req, res) => {
    try {
      const { start, end } = req.query;
      if (!start || !end) {
        return res.status(400).json({ error: 'start and end query params required' });
      }
      const params = { api_key: nasaApiKey, start_date: start, end_date: end };
      const key = `range:${start}_${end}`;
      const cached = cache.get(key);
      if (cached) return res.json(cached);

      const response = await axios.get('https://api.nasa.gov/planetary/apod', { params });
      cache.set(key, response.data);
      res.json(response.data);
    } catch (err) {
      console.error(err?.response?.data || err.message);
      res.status(502).json({ error: 'Failed to fetch APOD range' });
    }
  });

  return router;
}

module.exports = { createApodRouter };
