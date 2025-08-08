import type { Address } from "../types";

/**
 * Email validation regex
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * US ZIP code validation regex
 */
const ZIP_REGEX = /^\d{5}(-\d{4})?$/;

/**
 * Validate email address
 */
export const isValidEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email.trim());
};

/**
 * Validate ZIP code (US format)
 */
export const isValidZipCode = (zip: string): boolean => {
  return ZIP_REGEX.test(zip.trim());
};

/**
 * Validate required string field
 */
export const isValidRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

/**
 * Validate address object
 */
export const validateAddress = (address: Omit<Address, "id">): string[] => {
  const errors: string[] = [];

  if (!isValidRequired(address.street)) {
    errors.push("Street address is required");
  }

  if (!isValidRequired(address.city)) {
    errors.push("City is required");
  }

  if (!isValidRequired(address.state)) {
    errors.push("State is required");
  }

  if (!isValidZipCode(address.zip)) {
    errors.push("Valid ZIP code is required");
  }

  if (!isValidRequired(address.type)) {
    errors.push("Address type is required");
  }

  return errors;
};

/**
 * Validate quantity (must be positive integer)
 */
export const isValidQuantity = (quantity: number): boolean => {
  return Number.isInteger(quantity) && quantity > 0;
};

/**
 * Validate price (must be positive number)
 */
export const isValidPrice = (price: number): boolean => {
  return typeof price === "number" && price > 0;
};
