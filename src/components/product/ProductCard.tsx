import React, { useState } from "react";
import { Package, Plus, Check } from "lucide-react";
import type { Product } from "../../types";
import { useAppContext } from "../../hooks/useAppContext";
import { Card, Button, Select } from "../ui";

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

        <p className="text-2xl font-bold text-blue-600 mb-4">
          ${product.price}
        </p>

        <div className="mb-4">
          <Select
            label="Variant"
            value={selectedVariant.id}
            onChange={(e) => {
              const variant = product.variants.find(
                (v) => v.id === parseInt(e.target.value)
              );
              if (variant) {
                setSelectedVariant(variant);
              }
            }}
          >
            {product.variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.name}{" "}
                {variant.stock === 0
                  ? "(Out of Stock)"
                  : `(${variant.stock} left)`}
              </option>
            ))}
          </Select>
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
