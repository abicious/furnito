import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../App';

export function CartPage() {
  const { cart, removeFromCart } = useCart();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-stone-800 mb-4">Your Shopping Cart is Empty</h2>
        <Link to="/shop" className="bg-amber-800 text-white px-6 py-3 rounded-lg font-medium">Explore Products</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8">Shopping Cart</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-xl border border-stone-200">
              <div className="flex items-center space-x-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div>
                  <h3 className="font-bold text-stone-900">{item.name}</h3>
                  <p className="text-stone-500 text-sm">Qty: {item.quantity}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-stone-900">${item.price * item.quantity}</p>
                <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-600 hover:underline mt-1">Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200 h-fit space-y-4">
          <h2 className="text-xl font-bold text-stone-900">Order Summary</h2>
          <div className="flex justify-between text-stone-600">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <div className="flex justify-between text-stone-600">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <hr />
          <div className="flex justify-between font-bold text-lg text-stone-900">
            <span>Total</span>
            <span>${subtotal}</span>
          </div>
          <Link to="/checkout" className="block text-center bg-amber-800 text-white w-full py-3 rounded-lg font-medium hover:bg-amber-900">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}