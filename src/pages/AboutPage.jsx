import React from "react";

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-serif font-bold text-stone-900">
          Our Story
        </h1>
        <p className="text-stone-600 text-lg">
          At Furnito, we believe your living space should be a reflection of
          calm, beauty, and functional luxury.
        </p>
      </div>
      <img
        src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000"
        alt="Furnito Workshop"
        className="w-full h-96 object-cover rounded-2xl"
      />
    </div>
  );
}
