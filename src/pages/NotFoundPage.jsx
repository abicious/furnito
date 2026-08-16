import React from "react";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="text-center py-24 space-y-4">
      <h1 className="text-6xl font-serif font-bold text-amber-800">404</h1>
      <p className="text-xl text-stone-600">Page not found.</p>
      <Link
        to="/"
        className="inline-block bg-amber-800 text-white px-6 py-3 rounded-lg"
      >
        Return to Home
      </Link>
    </div>
  );
}
