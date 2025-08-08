import type { Product } from "../types";

/**
 * Filter products by availability
 */
export const getAvailableProducts = (products: Product[]): Product[] => {
  return products.filter((product) => product.inStock);
};

/**
 * Filter products by search term
 */
export const searchProducts = (
  products: Product[],
  searchTerm: string
): Product[] => {
  if (!searchTerm.trim()) return products;

  const term = searchTerm.toLowerCase();
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(term) ||
      product.variants.some((variant) =>
        variant.name.toLowerCase().includes(term)
      )
  );
};

/**
 * Sort products by different criteria
 */
export const sortProducts = (
  products: Product[],
  sortBy: "name" | "price" | "stock"
): Product[] => {
  return [...products].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "price":
        return a.price - b.price;
      case "stock": {
        const aStock = a.variants.reduce((sum, v) => sum + v.stock, 0);
        const bStock = b.variants.reduce((sum, v) => sum + v.stock, 0);
        return bStock - aStock; // High to low stock
      }
      default:
        return 0;
    }
  });
};

/**
 * Get total stock for a product across all variants
 */
export const getTotalStock = (product: Product): number => {
  return product.variants.reduce((total, variant) => total + variant.stock, 0);
};
