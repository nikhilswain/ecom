import React, { useState } from "react";
import { Package, Plus, Check } from "lucide-react";
import type { Product } from "../../types";
import { useAppContext } from "../../hooks/useAppContext";
import { Card, Button } from "../ui";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useAppContext();
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    if (!product.inStock || selectedVariant.stock === 0) return;

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        cartId: `${product.id}-${selectedVariant.id}-${Date.now()}`,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variantId: selectedVariant.id,
        variantName: selectedVariant.name,
        quantity: 1,
      },
    });

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const isOutOfStock = !product.inStock || selectedVariant.stock === 0;

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>

        <p className="text-2xl font-bold text-blue-600 mb-3">
          ${product.price}
        </p>

        {/* Category and Rating */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {product.category}
          </span>
          <div className="flex items-center space-x-1">
            <span className="text-sm text-yellow-500">★</span>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Variant Selection */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">
            {product.variants[0].name.includes("GB") ||
            product.variants[0].name.includes("TB")
              ? "Storage:"
              : product.variants[0].name.includes("mm")
              ? "Size:"
              : product.variants[0].name.includes("MX")
              ? "Switch Type:"
              : "Variant:"}{" "}
            {selectedVariant.name}
          </p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => setSelectedVariant(variant)}
                disabled={variant.stock === 0}
                className={`px-3 py-2 text-sm border rounded-md transition-all duration-200 ${
                  selectedVariant.id === variant.id
                    ? "border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500"
                    : variant.stock === 0
                    ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                }`}
              >
                <div className="flex flex-col items-center">
                  <span className="font-medium">{variant.name}</span>
                  {variant.stock === 0 ? (
                    <span className="text-xs text-red-500">Out of stock</span>
                  ) : variant.stock < 5 ? (
                    <span className="text-xs text-orange-500">
                      {variant.stock} left
                    </span>
                  ) : (
                    <span className="text-xs text-green-600">In stock</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="w-full"
          variant={
            isOutOfStock ? "secondary" : addedToCart ? "success" : "primary"
          }
        >
          {isOutOfStock ? (
            <>
              <Package className="h-4 w-4" />
              Out of Stock
            </>
          ) : addedToCart ? (
            <>
              <Check className="h-4 w-4" />
              Added to Cart!
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add to Cart
            </>
          )}
        </Button>

        {selectedVariant.stock > 0 && selectedVariant.stock < 10 && (
          <p className="text-sm text-orange-600 mt-2">
            Only {selectedVariant.stock} left in stock!
          </p>
        )}
      </div>
    </Card>
  );
};
