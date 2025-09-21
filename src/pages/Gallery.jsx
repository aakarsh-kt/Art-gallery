export default function Gallery() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="nav-container flex items-center justify-between py-4">
            {/* Left Nav */}
            <div className="nav-left">
              <ul className="nav-menu flex gap-4">
                <li><a href="/main" className="nav-link">Home</a></li>
                <li><a href="/shop" className="nav-link">Shop</a></li>
                <li><a href="/gallery" className="nav-link active">Gallery</a></li>
              </ul>
            </div>

            {/* Center Logo */}
            <div className="logo-center text-center">
              <div className="logo-container flex flex-col items-center">
                <img src="/logo.png" alt="Samantha Ellis Art" className="logo-image" />
              </div>
              <h1 className="logo-text">
                <a href="/main">Samantha <span className="accent">Ellis</span></a>
              </h1>
            </div>

            {/* Right Nav */}
            <div className="nav-right">
              <ul className="nav-menu flex gap-4">
                <li><a href="/about" className="nav-link">About</a></li>
                <li><a href="/blog" className="nav-link">Blog</a></li>
                <li><a href="/contact" className="nav-link">Contact</a></li>
              </ul>
            </div>

            {/* Actions */}
            <div className="header-actions flex items-center gap-4">
              <button className="cart-toggle relative">
                <i className="fas fa-shopping-cart"></i>
                <span className="cart-count absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                  0
                </span>
              </button>
              <button className="hamburger flex flex-col gap-1" aria-label="Toggle mobile menu">
                <span className="hamburger-line w-6 h-0.5 bg-black"></span>
                <span className="hamburger-line w-6 h-0.5 bg-black"></span>
                <span className="hamburger-line w-6 h-0.5 bg-black"></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content gallery-page flex-grow">
        <div className="container py-12">
          {/* Page Header */}
          <div className="page-header text-center mb-8">
            <h1 className="text-4xl font-bold">
              <i className="fas fa-images mr-2"></i> Gallery
            </h1>
            <p className="mt-2 text-gray-600">
              Explore my complete collection of paintings inspired by skies, stars,
              natural disasters, and historical moments.
            </p>
          </div>

          {/* Stats */}
          <div className="gallery-stats grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 text-center">
            <div className="stat-item">
              <i className="fas fa-palette text-xl"></i>
              <div className="stat-number text-2xl font-bold">32</div>
              <div className="stat-label">Original Paintings</div>
            </div>
            <div className="stat-item">
              <i className="fas fa-store text-xl"></i>
              <div className="stat-number text-2xl font-bold">15</div>
              <div className="stat-label">Available for Purchase</div>
            </div>
            <div className="stat-item">
              <i className="fas fa-tags text-xl"></i>
              <div className="stat-number text-2xl font-bold">6</div>
              <div className="stat-label">Categories</div>
            </div>
            <div className="stat-item">
              <i className="fas fa-medal text-xl"></i>
              <div className="stat-number text-2xl font-bold">8</div>
              <div className="stat-label">Exhibitions</div>
            </div>
          </div>

          {/* Filters */}
          <div className="gallery-filters flex flex-wrap gap-3 justify-center mb-12">
            <button className="filter-btn active"><i className="fas fa-th"></i> All</button>
            <button className="filter-btn"><i className="fas fa-cloud"></i> Clouds</button>
            <button className="filter-btn"><i className="fas fa-star"></i> Stars</button>
            <button className="filter-btn"><i className="fas fa-bolt"></i> Natural Disasters</button>
            <button className="filter-btn"><i className="fas fa-mountain"></i> Landscapes</button>
            <button className="filter-btn"><i className="fas fa-pencil-alt"></i> Drawings</button>
            <button className="filter-btn"><i className="fas fa-landmark"></i> Historical</button>
          </div>

          {/* Gallery Grid */}
          <div className="gallery-masonry grid md:grid-cols-3 gap-8">
            {/* Example Item */}
            <div className="gallery-item">
              <div className="gallery-image-wrapper relative">
                <img src="/gallery1.jpg" alt="I've Found It" className="painting-image w-full h-auto" />
                <div className="status-badge absolute top-2 left-2 bg-green-600 text-white px-2 rounded">
                  Available
                </div>
                <div className="gallery-overlay absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition flex items-center justify-center">
                  <div className="overlay-content text-white text-center space-y-3">
                    <h4 className="text-xl font-semibold">I've Found It</h4>
                    <p><i className="fas fa-calendar"></i> 2022 • <i className="fas fa-cloud"></i> Clouds</p>
                    <div className="overlay-actions flex gap-3 justify-center">
                      <button className="overlay-btn"><i className="fas fa-eye"></i> View</button>
                      <button className="overlay-btn"><i className="fas fa-cart-plus"></i> Cart</button>
                      <button className="overlay-btn"><i className="fas fa-share"></i> Share</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="gallery-info mt-3">
                <h3 className="gallery-title font-semibold">I've Found It</h3>
                <p className="gallery-meta text-gray-600 flex flex-wrap gap-3 text-sm">
                  <span><i className="fas fa-calendar"></i> 2022</span>
                  <span><i className="fas fa-ruler"></i> 100×100cm</span>
                  <span className="price font-bold"><i className="fas fa-tag"></i> £769</span>
                </p>
              </div>
            </div>

            {/* Add more gallery items similarly */}
          </div>

          {/* Load More */}
          <div className="load-more-section text-center mt-12">
            <button className="btn btn--secondary load-more-btn px-6 py-2 border rounded">
              <i className="fas fa-plus"></i> Load More Artwork
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer bg-gray-100 py-8 mt-12">
        <div className="container">
          <div className="footer-content grid md:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="text-lg font-semibold">Samantha Ellis Art</h3>
              <p>
                Original oil paintings inspired by the sky, stars, and history's most
                defining moments.
              </p>
              <div className="social-links flex gap-3 mt-2">
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Quick Links</h4>
              <ul className="space-y-1">
                <li><a href="/shop"><i className="fas fa-store"></i> Shop</a></li>
                <li><a href="/gallery"><i className="fas fa-images"></i> Gallery</a></li>
                <li><a href="/about"><i className="fas fa-user"></i> About</a></li>
                <li><a href="/contact"><i className="fas fa-envelope"></i> Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Connect</h4>
              <ul className="space-y-1">
                <li><i className="fas fa-envelope"></i> <a href="mailto:hello@samanthaellisart.com">hello@samanthaellisart.com</a></li>
                <li><i className="fas fa-map-marker-alt"></i> Northamptonshire, UK</li>
                <li><i className="fas fa-phone"></i> Available for commissions</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom text-center text-gray-500 text-sm">
            <p>
              &copy; 2024 Samantha Ellis Art. All rights reserved. | Built with ❤️ for art lovers
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
