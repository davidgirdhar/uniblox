const express = require('express');
const { getCart, clearCart } = require('../services/cartService');
const { addOrder, isNthOrderForDiscount } = require('../services/orderService');
const { Mutex } = require('async-mutex');

const router = express.Router();
const checkoutMutex = new Mutex();

router.post('/:userId', async (req, res) => {
  await checkoutMutex.runExclusive(async () => {
    const { userId } = req.params;

    const cart = getCart(userId);
    if (!cart || cart.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    let discountApplied = false;
    if (isNthOrderForDiscount()) {
      total *= 0.9; // Apply 10% discount
      discountApplied = true;
    }

    addOrder({ userId, cart, total, discountCode: discountApplied ? 'AUTO_DISCOUNT' : null });
    clearCart(userId);

    res.json({
      message: 'Order placed successfully',
      orderTotal: total,
      discountApplied
    });
  });
});

module.exports = router;
