import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  CreditCard,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAppContext } from "../hooks/useAppContext";
import { Button, Card } from "../components/ui";

export const Cart: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(
    state.user.addresses.find((addr) => addr.isDefault)?.id ||
      state.user.addresses[0]?.id ||
      null
  );

  useEffect(() => {
    document.title = "Shopping Cart - TechStore";
  }, []);

  const updateQuantity = (cartId: string, newQuantity: number) => {
    dispatch({
      type: "UPDATE_CART_QUANTITY",
      payload: { cartId, quantity: newQuantity },
    });
  };

  const removeItem = (cartId: string) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: { cartId },
    });
  };

  const subtotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      // Create a new order
      const newOrder = {
        id: `ORD-${Date.now()}`,
        orderDate: new Date().toISOString(),
        status: "shipped" as const,
        subtotal: subtotal,
        tax: tax,
        shipping: shipping,
        total: total,
        estimatedDelivery: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000
        ).toISOString(), // 7 days from now
        shippingAddress:
          state.user.addresses.find((addr) => addr.id === selectedAddressId) ||
          state.user.addresses[0],
        items: state.cart.map((cartItem) => {
          const product = state.products.find((p) => p.id === cartItem.id);
          const variant = product?.variants.find(
            (v) => v.id === cartItem.variantId
          );
          return {
            productId: cartItem.id,
            id: cartItem.id,
            name: cartItem.name,
            price: cartItem.price,
            image: cartItem.image,
            quantity: cartItem.quantity,
            variantId: cartItem.variantId,
            variantName: variant?.name || cartItem.variantName,
          };
        }),
      };

      // Dispatch the order
      dispatch({ type: "PLACE_ORDER", payload: newOrder });
      dispatch({ type: "CLEAR_CART" });
      setIsCheckingOut(false);
      toast.success("Order placed successfully! 🎉");
      navigate("/orders");
    }, 2000);
  };

  if (state.cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <ShoppingCart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your cart is empty
        </h2>
        <p className="text-gray-600 mb-6">
          Add some amazing products to get started!
        </p>
        <Button className="mx-auto" onClick={() => navigate("/")}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center mb-8">
        <button
          onClick={() => navigate("/")}
          className="mr-4 p-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Cart Items</h2>
            <div className="space-y-4">
              {state.cart.map((item) => (
                <div
                  key={item.cartId}
                  className="flex items-center space-x-4 py-4 border-b last:border-b-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />

                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      Variant: {item.variantName}
                    </p>
                    <p className="text-lg font-semibold text-blue-600">
                      ${item.price}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        updateQuantity(item.cartId, item.quantity - 1)
                      }
                    >
                      <Minus className="h-4 w-4" />
                    </Button>

                    <span className="w-8 text-center font-medium">
                      {item.quantity}
                    </span>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        updateQuantity(item.cartId, item.quantity + 1)
                      }
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(item.cartId)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card className="p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t pt-3 flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Shipping Address Selection */}
            {state.user.addresses.length > 1 && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-semibold mb-2">Shipping Address</h3>
                <div className="space-y-2">
                  {state.user.addresses.map((address) => (
                    <label
                      key={address.id}
                      className="flex items-start space-x-3 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="shippingAddress"
                        value={address.id}
                        checked={selectedAddressId === address.id}
                        onChange={() => setSelectedAddressId(address.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">
                            {address.type}
                          </span>
                          {address.isDefault && (
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600">
                          {address.street}, {address.city}, {address.state}{" "}
                          {address.zip}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {subtotal < 100 && (
              <p className="text-sm text-gray-600 mb-4">
                Add ${(100 - subtotal).toFixed(2)} more for free shipping!
              </p>
            )}

            <div className="space-y-3">
              <Button
                onClick={() => navigate("/")}
                variant="ghost"
                className="w-full"
                size="lg"
              >
                Continue Shopping
              </Button>

              <Button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full"
                size="lg"
              >
                {isCheckingOut ? (
                  "Processing..."
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    Checkout
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
