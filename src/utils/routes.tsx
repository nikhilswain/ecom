import React from "react";
import { Routes, Route } from "react-router-dom";
import { Dashboard, Cart, Profile, MyOrders } from "../pages";

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/orders" element={<MyOrders />} />
      <Route path="*" element={<Dashboard />} />
    </Routes>
  );
};
