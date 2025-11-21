const express = require('express');
const { addItemToCart, getCart, updateItemInCart, deleteItemFromCart } = require('../services/cartService');

const router = express.Router();

// Add item to cart
router.post('/:userId/add', (req, res) => {
  const { userId } = req.params;
  const { itemId, quantity, price } = req.body;

  if (!itemId || !quantity || !price) {
    return res.status(400).json({ error: 'itemId, quantity and price are required' });
  }

  addItemToCart(userId, { itemId, quantity, price });
  res.json({ message: 'Item added to cart', cart: getCart(userId) });
});

// Get user cart
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  const cart = getCart(userId);
  res.json({ cart });
});

// Update item in cart
router.put('/:userId/', (req, res) => {
  const { userId } = req.params;
  const { itemId, quantity, price } = req.body;

  if (!itemId) {
    return res.status(400).json({ error: 'itemId is required for update' });
  }

  const updated = updateItemInCart(userId, { itemId, quantity, price });
  if (!updated) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  res.json({ message: 'Item updated', cart: getCart(userId) });
});

// Delete item from cart
router.delete('/:userId/:itemId', (req, res) => {
  const { userId, itemId } = req.params;

  const deleted = deleteItemFromCart(userId, itemId);
  if (!deleted) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  res.json({ message: 'Item deleted', cart: getCart(userId) });
});

module.exports = router;
