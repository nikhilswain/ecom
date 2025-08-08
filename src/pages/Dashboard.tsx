import React, { useEffect } from "react";
import { useAppContext } from "../hooks/useAppContext";
import { ProductCard } from "../components/product";

export const Dashboard: React.FC = () => {
  const { state } = useAppContext();

  useEffect(() => {
    document.title = "TechStore - Premium Electronics";
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Premium Tech Products
        </h1>
        <p className="text-gray-600">
          Discover our curated selection of high-quality tech accessories
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {state.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
