import React from "react";

export function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8">Contact Us</h1>
      <form className="bg-white p-8 rounded-xl border border-stone-200 space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          rows="5"
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg"
        ></textarea>
        <button className="bg-amber-800 text-white px-8 py-3 rounded-lg font-medium">
          Send Message
        </button>
      </form>
    </div>
  );
}
