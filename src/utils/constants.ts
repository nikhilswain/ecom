// Application constants and configuration

export const APP_CONFIG = {
  name: "TechStore",
  version: "1.0.0",
  description: "Premium Tech Products E-commerce Store",
} as const;

export const BUSINESS_RULES = {
  freeShippingThreshold: 100,
  taxRate: 0.08,
  standardShippingCost: 9.99,
  lowStockThreshold: 10,
} as const;

export const UI_CONFIG = {
  cartUpdateDelay: 2000, // milliseconds
  checkoutProcessingDelay: 2000,
  imageLoadingTimeout: 5000,
} as const;

export const ROUTES = {
  home: "/",
  cart: "/cart",
  profile: "/profile",
} as const;

export const PRODUCT_VARIANTS = {
  sizes: ["Small", "Medium", "Large", "X-Large"],
  colors: ["Black", "White", "Red", "Blue", "Green"],
  materials: ["Cotton", "Polyester", "Wool", "Silk"],
} as const;

export const ADDRESS_TYPES = ["Home", "Work", "Other"] as const;
