const express = require('express');
const { getStats, setNthOrderForDiscount, getNthOrderForDiscount } = require('../services/orderService');

const router = express.Router();

router.get('/stats', (req, res) => {
  res.json(getStats());
});

// Update nth order number for discount
router.put('/discount-nth-order', (req, res) => {
  const { nthOrder } = req.body;

  if (!nthOrder || typeof nthOrder !== 'number' || nthOrder < 1 || !Number.isInteger(nthOrder)) {
    return res.status(400).json({ error: 'nthOrder must be a positive integer' });
  }

  const updated = setNthOrderForDiscount(nthOrder);
  if (updated) {
    return res.json({ message: `nthOrderForDiscount updated to ${nthOrder}` });
  } else {
    return res.status(400).json({ error: 'Failed to update nthOrderForDiscount' });
  }
});

// Optional: get current nth order value
router.get('/discount-nth-order', (req, res) => {
  const value = getNthOrderForDiscount();
  res.json({ nthOrderForDiscount: value });
});

module.exports = router;
