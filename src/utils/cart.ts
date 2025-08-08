import type { CartItem } from "../types";

/**
 * Generate a unique cart ID for cart items
 */
export const generateCartId = (
  productId: number,
  variantId: number
): string => {
  return `${productId}-${variantId}-${Date.now()}`;
};

/**
 * Check if a product variant is out of stock
 */
export const isOutOfStock = (
  inStock: boolean,
  variantStock: number
): boolean => {
  return !inStock || variantStock === 0;
};

/**
 * Get low stock warning threshold
 */
export const getLowStockWarning = (stock: number, threshold = 10): boolean => {
  return stock > 0 && stock < threshold;
};

/**
 * Calculate cart totals
 */
export const getCartTotals = (items: CartItem[]) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08; // 8% tax rate
  const shipping = subtotal > 100 ? 0 : 9.99; // Free shipping over $100
  const total = subtotal + tax + shipping;

  return {
    subtotal: Number(subtotal.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    shipping: Number(shipping.toFixed(2)),
    total: Number(total.toFixed(2)),
    freeShippingRemaining:
      subtotal < 100 ? Number((100 - subtotal).toFixed(2)) : 0,
  };
};
