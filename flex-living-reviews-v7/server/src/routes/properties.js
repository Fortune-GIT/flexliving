
const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Single property
router.get('/properties/:id', (req, res) => {
  const file = path.join(__dirname, '../data/properties.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const prop = data[req.params.id];
  if (!prop) return res.status(404).json({ error: 'Property not found' });
  res.json(prop);
});

// List properties (?city=)
router.get('/properties', (req, res) => {
  const file = path.join(__dirname, '../data/properties.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const items = Object.values(data);
  const city = (req.query.city || '').toLowerCase();
  const filtered = city ? items.filter(p => (p.location || '').toLowerCase().includes(city)) : items;
  res.json(filtered);
});

module.exports = router;
