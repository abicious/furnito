import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1500);

  const categories = ["All", "Living Room", "Lighting", "Dining"];

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;
    return matchesCategory && matchesPrice;
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-serif font-bold text-stone-900 mb-8">
        Catalog
      </h1>

      <div className="grid md:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="space-y-6 bg-white p-6 rounded-xl border border-stone-200 h-fit">
          <div>
            <h3 className="font-bold text-stone-800 mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`block w-text-left text-sm w-full text-left py-1.5 px-3 rounded-md transition ${selectedCategory === cat ? "bg-amber-800 text-white" : "text-stone-600 hover:bg-stone-100"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-stone-800 mb-3">
              Max Price: ${maxPrice}
            </h3>
            <input
              type="range"
              min="100"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-amber-800"
            />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden border border-stone-200"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-52 w-full object-cover"
              />
              <div className="p-4">
                <span className="text-xs text-amber-700 font-semibold">
                  {product.category}
                </span>
                <h3 className="font-bold text-stone-900 mt-1">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-bold text-lg">${product.price}</span>
                  <Link
                    to={`/product/${product.id}`}
                    className="text-sm bg-amber-800 text-white px-3 py-1.5 rounded hover:bg-amber-900"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
