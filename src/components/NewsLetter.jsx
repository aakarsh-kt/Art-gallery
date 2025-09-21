import React from "react";  

export default function Newsletter() {
  return (
    <section id="newsletter" className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-heading mb-6">Subscribe to our Newsletter</h2>
        <p className="text-gray-700 mb-8">Get updates about new art collections and exclusive offers.</p>
        <form className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto"
          />
          <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-hover transition w-full sm:w-auto">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
