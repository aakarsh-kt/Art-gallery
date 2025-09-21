import React from "react";  

import Header from './components/Header'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Shop from './components/Shop'  
// import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="font-body bg-primary-light text-gray-800">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <Shop />
        {/* <Newsletter /> */}
      </main>
      <Footer />
    </div>
  )
}

export default App;
