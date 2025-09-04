
const express = require('express');
const router = express.Router();

router.get('/google', async (req, res) => {
  const apiKey = process.env.GOOGLE_API_KEY;
  const placeId = req.query.placeId;
  if (!apiKey) return res.status(501).json({ error: 'Google Places API key not configured' });
  if (!placeId) return res.status(400).json({ error: 'Missing ?placeId=...' });

  try {
    const fields = 'rating,reviews,user_ratings_total,name';
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=${fields}&key=${apiKey}`;
    const resp = await fetch(url);
    const data = await resp.json();
    const result = data.result || {};
    const reviews = (result.reviews || []).map((r, idx) => ({
      reviewId: r.time || idx,
      listingId: placeId,
      listingName: result.name || 'Google Place',
      channel: 'google',
      type: 'guest-to-host',
      status: 'published',
      submittedAt: new Date(r.time * 1000).toISOString(),
      guestName: r.author_name || 'Anonymous',
      text: r.text || '',
      categories: [],
      overallScore10: typeof r.rating === 'number' ? (r.rating / 5) * 10 : null,
      stars5: r.rating ?? null
    }));
    res.json({ listings: {}, reviews });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch Google reviews' });
  }
});

module.exports = router;
