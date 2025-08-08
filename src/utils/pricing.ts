export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export const calculateTotal = (
  items: Array<{ price: number; quantity: number }>
): number => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const calculateTax = (subtotal: number, taxRate = 0.08): number => {
  return subtotal * taxRate;
};

export const calculateShipping = (
  subtotal: number,
  freeShippingThreshold = 100,
  standardShipping = 9.99
): number => {
  return subtotal >= freeShippingThreshold ? 0 : standardShipping;
};
