import React from "react";
import { ShoppingCart, User, Package } from "lucide-react";
import { useAppContext } from "../../hooks/useAppContext";
import { useNavigate, useLocation } from "react-router-dom";

export const Header: React.FC = () => {
  const { state } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const cartItemsCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => navigate("/")}
            className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            TechStore
          </button>

          <div className="flex items-center space-x-6">
            <button
              onClick={() => navigate("/")}
              className={`transition-colors ${
                isActive("/")
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Products
            </button>

            <button
              onClick={() => navigate("/orders")}
              className={`flex items-center space-x-1 transition-colors ${
                isActive("/orders")
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              <Package className="h-5 w-5" />
              <span>Orders</span>
            </button>

            <button
              onClick={() => navigate("/cart")}
              className={`relative transition-colors ${
                isActive("/cart")
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate("/profile")}
              className={`transition-colors ${
                isActive("/profile")
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              <User className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};
