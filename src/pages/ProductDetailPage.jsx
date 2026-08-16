import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../App";

export function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product)
    return <div className="p-12 text-center">Product not found.</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[450px] object-cover rounded-2xl"
        />
        <div className="space-y-6">
          <span className="text-sm uppercase tracking-wider text-amber-700 font-bold">
            {product.category}
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900">
            {product.name}
          </h1>
          <p className="text-2xl font-bold text-stone-900">${product.price}</p>
          <p className="text-stone-600 leading-relaxed">
            {product.description}
          </p>

          <div className="border-t border-b border-stone-200 py-4 space-y-2">
            <p className="text-sm text-stone-600">
              <span className="font-semibold text-stone-800">Dimensions:</span>{" "}
              {product.dimensions}
            </p>
            <p className="text-sm text-stone-600">
              <span className="font-semibold text-stone-800">Material:</span>{" "}
              {product.material}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex border border-stone-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-stone-600 hover:bg-stone-100"
              >
                -
              </button>
              <span className="px-4 py-2 font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 text-stone-600 hover:bg-stone-100"
              >
                +
              </button>
            </div>
            <button
              onClick={() => addToCart(product, quantity)}
              className="flex-1 bg-amber-800 text-white py-3 rounded-lg font-medium hover:bg-amber-900 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
