// hotel-api.js
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const SERPAPI_KEY = 'API_KEY'; // <-- Put your SerpApi key here

function mapAdToHotel(ad) {
  return {
    name: ad.name,
    overall_rating: ad.overall_rating || null,
    rate_per_night: ad.price || null,
    thumbnail: ad.thumbnail || null
  };
}

app.get('/search-hotels', async (req, res) => {
  const {
    q = 'Sydney',
    check_in_date = '2025-07-19',
    check_out_date = '2025-07-22',
    hotel_class = '5',
    adults = '2',
    children = '0',
    gl = 'us',
    hl = 'en'
  } = req.query;

  // Compose SerpApi url
  const params = new URLSearchParams({
    engine: 'google_hotels',
    api_key: SERPAPI_KEY,
    q,
    check_in_date,
    check_out_date,
    hotel_class,
    adults,
    children,
    gl,
    hl
  });

  const url = `https://serpapi.com/search?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("SerpApi request failed");
    }
    const data = await response.json();

    // Use 'ads' as the main result array (as in your paste.txt),
    // fallback to 'properties' if available and wanted
    const hotels = Array.isArray(data.ads)
      ? data.ads.map(mapAdToHotel)
      : [];

    res.json({ hotels });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Hotel API wrapper running on port ${PORT}`);
});
