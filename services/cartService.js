const { userCarts } = require('../data/store');

function addItemToCart(userId, item) {
  if (!userCarts[userId]) {
    userCarts[userId] = [];
  }

  const existingItemIndex = userCarts[userId].findIndex(ci => ci.itemId === item.itemId);

  if (existingItemIndex !== -1) {
    userCarts[userId][existingItemIndex].quantity += item.quantity;
    userCarts[userId][existingItemIndex].price = item.price;
  } else {
    userCarts[userId].push(item);
  }
}

function getCart(userId) {
  return userCarts[userId] || [];
}

function updateItemInCart(userId, item) {
  if (!userCarts[userId]) return false;

  const index = userCarts[userId].findIndex(ci => ci.itemId === item.itemId);

  if (index === -1) return false;

  // Update only provided fields
  if (item.quantity !== undefined) userCarts[userId][index].quantity = item.quantity;
  if (item.price !== undefined) userCarts[userId][index].price = item.price;

  return true;
}

function deleteItemFromCart(userId, itemId) {
  if (!userCarts[userId]) return false;

  const initialLength = userCarts[userId].length;
  userCarts[userId] = userCarts[userId].filter(ci => ci.itemId !== itemId);

  return userCarts[userId].length !== initialLength;
}

function clearCart(userId) {
  userCarts[userId] = [];
}

module.exports = {
  addItemToCart,
  getCart,
  updateItemInCart,
  deleteItemFromCart,
  clearCart
};
