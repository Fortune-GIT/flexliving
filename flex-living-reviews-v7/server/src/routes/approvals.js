
const express = require('express');
const path = require('path');
const fs = require('fs');
const { normalizeHostawayReview } = require('../normalize');
const { readApprovals, writeApprovals } = require('../utils/storage');
const router = express.Router();

router.post('/approve', (req, res) => {
  const { reviewId, listingId, approved } = req.body || {};
  if (typeof reviewId === 'undefined' || !listingId) return res.status(400).json({ error: 'reviewId and listingId are required' });
  const store = readApprovals();
  store[listingId] = store[listingId] || {};
  if (approved) store[listingId][reviewId] = true;
  else delete store[listingId][reviewId];
  writeApprovals(store);
  res.json({ ok: true });
});

router.get('/approved', (req, res) => {
  const { listingId } = req.query;
  if (!listingId) return res.status(400).json({ error: 'listingId is required' });

  const store = readApprovals();
  const approvedIds = store[listingId] ? Object.keys(store[listingId]).map(id => Number(id)) : [];

  const file = path.join(__dirname, '../data/hostaway-mock.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const normalized = raw.result.map(normalizeHostawayReview);
  const selected = normalized.filter(r => approvedIds.includes(r.reviewId) && r.listingId === listingId);
  res.json(selected);
});

module.exports = router;
