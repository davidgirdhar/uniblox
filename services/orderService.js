const { orders } = require('../data/store');

let nthOrderForDiscount = 5; // default value

function setNthOrderForDiscount(value) {
  if (typeof value === 'number' && value > 0 && Number.isInteger(value)) {
    nthOrderForDiscount = value;
    return true;
  }
  return false;
}

function getNthOrderForDiscount() {
  return nthOrderForDiscount;
}

function isNthOrderForDiscount() {
  return (orders.length + 1) % nthOrderForDiscount === 0;
}

function addOrder(order) {
  orders.push(order);
}

function getStats() {
  const itemsCountMap = {};
  let totalPurchaseAmount = 0;
  let totalDiscountAmount = 0;

  orders.forEach(order => {
    order.cart.forEach(item => {
      itemsCountMap[item.itemId] = (itemsCountMap[item.itemId] || 0) + item.quantity;
    });
    totalPurchaseAmount += order.total;
    if (order.discountCode) {
      const originalTotal = order.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      totalDiscountAmount += originalTotal * 0.1;
    }
  });

  return {
    itemsCount: itemsCountMap,
    totalPurchaseAmount,
    totalDiscountAmount,
    nthOrderForDiscount
  };
}

module.exports = {
  setNthOrderForDiscount,
  getNthOrderForDiscount,
  isNthOrderForDiscount,
  addOrder,
  getStats
};
