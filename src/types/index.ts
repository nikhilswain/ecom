// Product Types
export interface ProductVariant {
  id: number;
  name: string;
  stock: number;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  variants: ProductVariant[];
  inStock: boolean;
  category: string;
  rating: number;
  reviewCount: number;
}

// Cart Types
export interface CartItem {
  cartId: string;
  id: number;
  name: string;
  price: number;
  image: string;
  variantId: number;
  variantName: string;
  quantity: number;
}

// Order Types
export interface OrderItem {
  productId: number;
  id: number;
  name: string;
  price: number;
  image: string;
  variantId: number;
  variantName: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  orderDate: string;
  estimatedDelivery?: string;
  shippingAddress: Address;
}

// Address Types
export interface Address {
  id: number;
  type: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

// User Types
export interface User {
  name: string;
  email: string;
  addresses: Address[];
  orders: Order[];
}

// Application State
export interface AppState {
  cart: CartItem[];
  currentPage: string;
  user: User;
  products: Product[];
}

// Action Types
export type AppAction =
  | { type: "SET_PAGE"; payload: string }
  | { type: "ADD_TO_CART"; payload: CartItem }
  | {
      type: "UPDATE_CART_QUANTITY";
      payload: { cartId: string; quantity: number };
    }
  | { type: "REMOVE_FROM_CART"; payload: { cartId: string } }
  | { type: "CLEAR_CART" }
  | { type: "ADD_ADDRESS"; payload: Address }
  | { type: "EDIT_PROFILE"; payload: { name: string; email: string } }
  | { type: "PLACE_ORDER"; payload: Order };

// UI Component Props Types
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost" | "success";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: React.ReactNode;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
}

// Context Types
export interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

// Router Types
export type PageType = "dashboard" | "cart" | "profile" | "orders";
