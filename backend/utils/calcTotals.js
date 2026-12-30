const PLATFORM_FEE = 20;

// items = [{ product: {price, discount}, quantity }]
module.exports = (items) => {
  const mrp = items.reduce((sum, c) => sum + c.product.price * c.quantity, 0);
  const discount = items.reduce((sum, c) => sum + c.product.discount * c.quantity, 0);
  const platformFee = items.length ? PLATFORM_FEE : 0;
  return { mrp, discount, platformFee, total: mrp - discount + platformFee };
};