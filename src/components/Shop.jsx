import React from "react";  

export default function Shop() {
  const products = [
    { name: 'Abstract Painting', price: '$250', img: '/images/product1.jpg' },
    { name: 'Modern Art Sculpture', price: '$450', img: '/images/product2.jpg' },
    { name: 'Landscape Painting', price: '$300', img: '/images/product3.jpg' },
  ];

  return (
    <section id="shop" className="py-20 bg-primary-light">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading text-center mb-12">Shop</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition duration-300">
              <img src={product.img} alt={product.name} className="w-full h-64 object-cover rounded-lg mb-4" />
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-primary font-bold mb-4">{product.price}</p>
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-hover transition">Buy Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
