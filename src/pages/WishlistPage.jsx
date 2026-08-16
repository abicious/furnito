import React from "react";
import { useWishlist } from "../App";

export function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8">My Wishlist</h1>
      {wishlist.length === 0 ? (
        <p className="text-stone-500">No items saved to your wishlist yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-xl border">
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover rounded-lg"
              />
              <h3 className="font-bold mt-2">{product.name}</h3>
              <p className="text-stone-700">${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
