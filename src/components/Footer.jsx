import React from "react";  

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <p>© 2025 My Art Gallery. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition">Instagram</a>
          <a href="#" className="hover:text-primary transition">Facebook</a>
          <a href="#" className="hover:text-primary transition">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
