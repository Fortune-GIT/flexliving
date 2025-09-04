
const express = require('express');
const path = require('path');
const fs = require('fs');
const { normalizeHostawayReview, aggregateByListing } = require('../normalize');
const router = express.Router();

router.get('/hostaway', (req, res) => {
  const file = path.join(__dirname, '../data/hostaway-mock.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const normalized = raw.result.map(normalizeHostawayReview);

  const { listingId, minScore10, from, to, type, channel } = req.query;
  let filtered = normalized;
  if (channel && channel !== 'hostaway') filtered = [];
  if (listingId) filtered = filtered.filter(r => r.listingId === listingId);
  if (type) filtered = filtered.filter(r => r.type === type);
  if (minScore10){ const m=parseFloat(minScore10); filtered = filtered.filter(r => (r.overallScore10 ?? 0) >= m); }
  if (from){ const f=new Date(from); filtered = filtered.filter(r=> r.submittedAt && new Date(r.submittedAt) >= f); }
  if (to){ const t=new Date(to); filtered = filtered.filter(r=> r.submittedAt && new Date(r.submittedAt) <= t); }

  const listings = aggregateByListing(filtered);
  res.json({ listings, reviews: filtered });
});

module.exports = router;
