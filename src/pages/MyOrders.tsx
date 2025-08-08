import React, { useEffect } from "react";
import { Package, Clock, Truck, CheckCircle, XCircle } from "lucide-react";
import { useAppContext } from "../hooks/useAppContext";
import type { Order, OrderItem } from "../types";

const getStatusIcon = (status: Order["status"]) => {
  switch (status) {
    case "pending":
      return <Clock className="w-5 h-5 text-yellow-500" />;
    case "processing":
      return <Package className="w-5 h-5 text-blue-500" />;
    case "shipped":
      return <Truck className="w-5 h-5 text-purple-500" />;
    case "delivered":
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case "cancelled":
      return <XCircle className="w-5 h-5 text-red-500" />;
    default:
      return <Clock className="w-5 h-5 text-gray-500" />;
  }
};

const getStatusColor = (status: Order["status"]) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "processing":
      return "bg-blue-100 text-blue-800";
    case "shipped":
      return "bg-purple-100 text-purple-800";
    case "delivered":
      return "bg-green-100 text-green-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const OrderItemCard: React.FC<{ item: OrderItem }> = ({ item }) => (
  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
    <img
      src={item.image}
      alt={item.name}
      className="w-16 h-16 object-cover rounded-md"
    />
    <div className="flex-1">
      <h4 className="font-semibold text-gray-900">{item.name}</h4>
      <p className="text-sm text-gray-600">Variant: {item.variantName}</p>
      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
    </div>
    <div className="text-right">
      <p className="font-semibold text-gray-900">${item.price.toFixed(2)}</p>
      <p className="text-sm text-gray-600">
        Total: ${(item.price * item.quantity).toFixed(2)}
      </p>
    </div>
  </div>
);

const OrderCard: React.FC<{ order: Order }> = ({ order }) => (
  <div className="bg-white rounded-lg shadow-md p-6 mb-6">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        {getStatusIcon(order.status)}
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Order {order.id}
          </h3>
          <p className="text-sm text-gray-600">
            Placed on {formatDate(order.orderDate)}
          </p>
        </div>
      </div>
      <div className="text-right">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
            order.status
          )}`}
        >
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
        <p className="text-lg font-bold text-gray-900 mt-1">
          ${order.total.toFixed(2)}
        </p>
      </div>
    </div>

    <div className="border-t pt-4">
      <div className="space-y-3">
        {order.items.map((item) => (
          <OrderItemCard
            key={`${item.productId}-${item.variantId}`}
            item={item}
          />
        ))}
      </div>
    </div>

    <div className="border-t pt-4 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Shipping Address</h4>
          <p className="text-sm text-gray-600">
            {order.shippingAddress.street}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
            {order.shippingAddress.zip}
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Order Summary</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>${order.shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-900 border-t pt-1">
              <span>Total:</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
          {order.estimatedDelivery && (
            <p className="text-sm text-gray-600 mt-2">
              <strong>Est. Delivery:</strong>{" "}
              {formatDate(order.estimatedDelivery)}
            </p>
          )}
        </div>
      </div>
    </div>
  </div>
);

const MyOrders: React.FC = () => {
  const { state } = useAppContext();
  const orders = state.user.orders || [];

  useEffect(() => {
    document.title = "My Orders - TechStore";
  }, []);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              No Orders Yet
            </h2>
            <p className="text-gray-600 mb-6">
              You haven't placed any orders yet. Start shopping to see your
              orders here!
            </p>
            <button
              onClick={() => (window.location.href = "#")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>
        <div className="space-y-6">
          {orders
            .sort(
              (a: Order, b: Order) =>
                new Date(b.orderDate).getTime() -
                new Date(a.orderDate).getTime()
            )
            .map((order: Order) => (
              <OrderCard key={order.id} order={order} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
