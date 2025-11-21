function generateDiscountCode() {
  return 'DISCOUNT-' + Math.random().toString(36).substring(2, 8).toUpperCase();
}

module.exports = generateDiscountCode;
