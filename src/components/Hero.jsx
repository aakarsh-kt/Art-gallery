// import React from "react";  

// export default function Hero() {
//   return (
//     <section className="relative h-screen flex items-center justify-center overflow-hidden">
//       <div className="absolute top-0 left-0 w-full h-full bg-primary/20 z-10"></div>
//       <div className="text-center z-20 p-8">
//         <h1 className="text-4xl md:text-6xl font-heading italic text-gray-900 mb-6">Welcome to My Art Gallery</h1>
//         <p className="text-lg md:text-2xl text-gray-700 mb-8">Discover beautiful paintings and collectibles</p>
//         <div className="flex gap-4 justify-center flex-wrap">
//           <button className="btn bg-primary text-white px-6 py-3 rounded-lg shadow-pink hover:bg-primary-hover transition-transform">Explore Gallery</button>
//           <button className="btn border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition-transform">Shop Now</button>
//         </div>
//       </div>
//     </section>
//   )
// }
import React from "react";
import { useInView } from "react-intersection-observer";

export default function Hero() {
  const { ref: quoteRef, inView: quoteVisible } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <section className="relative h-screen w-full ">
      {/* Background Video */}
      
      <video
        autoPlay
        loop
        muted
         playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        
      >
        <source src="/fixed.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
  

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-opacity-40 flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
          Welcome to the Art World
        </h1>
        <p className="text-xl md:text-2xl text-white max-w-3xl">
          Explore timeless paintings and discover inspirational quotes
        </p>
      </div>

      {/* Scroll Quote Section */}
      <div
        ref={quoteRef}
        className={`absolute bottom-0 w-full flex justify-center transition-all duration-1000 ${
          quoteVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <blockquote className="text-white text-2xl md:text-4xl italic font-serif max-w-3xl mx-auto drop-shadow-xl animate-fade-in">
          "Art enables us to find ourselves and lose ourselves at the same time."
        </blockquote>
        
       
      </div>
    </section>
  );
}
