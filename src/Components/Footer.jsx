import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-serif font-bold text-white mb-4">
            Furnito.
          </h2>
          <p className="text-sm text-stone-400">
            Timeless furniture for modern homes.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/shop" className="hover:text-white">
                Living Room
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-white">
                Lighting
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-white">
                Dining
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3">Newsletter</h4>
          <input
            type="email"
            placeholder="Enter email"
            className="w-full p-2 rounded bg-stone-800 text-white text-sm mb-2"
          />
          <button className="w-full bg-amber-800 text-white text-sm py-2 rounded">
            Subscribe
          </button>
        </div>
      </div>
    </footer>
  );
}
