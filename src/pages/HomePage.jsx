import React from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";

export function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-stone-100 py-24 px-6 md:px-12 rounded-b-3xl overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <span className="text-amber-700 font-medium tracking-wider text-sm uppercase">
              New Collection 2026
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 leading-tight">
              Design Your Sanctuary with{" "}
              <span className="text-amber-800">Furnito</span>.
            </h1>
            <p className="text-stone-600 text-lg">
              Discover timeless furniture crafted with sustainable materials and
              minimalist Scandinavian aesthetics.
            </p>
            <div className="flex space-x-4">
              <Link
                to="/shop"
                className="bg-amber-800 text-white px-8 py-3.5 rounded-full font-medium hover:bg-amber-900 transition"
              >
                Shop Collection
              </Link>
              <Link
                to="/about"
                className="border border-stone-300 text-stone-800 px-8 py-3.5 rounded-full font-medium hover:bg-stone-200 transition"
              >
                Explore Story
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
              alt="Furnito Interior"
              className="rounded-2xl shadow-xl object-cover h-[450px] w-full"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-stone-900">
              Featured Pieces
            </h2>
            <p className="text-stone-500">
              Handpicked items popular among interior designers
            </p>
          </div>
          <Link
            to="/shop"
            className="text-amber-800 font-medium hover:underline"
          >
            View All &rarr;
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.filter((p) => p.isFeatured).map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="p-5">
                <span className="text-xs text-amber-700 uppercase font-semibold">
                  {product.category}
                </span>
                <h3 className="text-lg font-bold text-stone-800 mt-1">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold text-stone-900">
                    ${product.price}
                  </span>
                  <Link
                    to={`/product/${product.id}`}
                    className="bg-stone-100 hover:bg-amber-800 hover:text-white text-stone-800 px-4 py-2 rounded-lg text-sm transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
