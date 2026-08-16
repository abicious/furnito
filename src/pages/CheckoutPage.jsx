import React from "react";

export function CheckoutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif font-bold text-stone-900 mb-8">
        Checkout
      </h1>
      <form
        className="space-y-8"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Order Placed Successfully!");
        }}
      >
        <div className="bg-white p-6 rounded-xl border border-stone-200 space-y-4">
          <h2 className="text-xl font-bold text-stone-800">Shipping Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              required
              className="p-3 border rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="Last Name"
              required
              className="p-3 border rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="p-3 border rounded-lg w-full md:col-span-2"
            />
            <input
              type="text"
              placeholder="Street Address"
              required
              className="p-3 border rounded-lg w-full md:col-span-2"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200 space-y-4">
          <h2 className="text-xl font-bold text-stone-800">Payment</h2>
          <input
            type="text"
            placeholder="Card Number"
            required
            className="p-3 border rounded-lg w-full"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="MM/YY"
              required
              className="p-3 border rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="CVC"
              required
              className="p-3 border rounded-lg w-full"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-amber-800 text-white py-4 rounded-xl font-bold text-lg hover:bg-amber-900"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}
