export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="nav-container flex items-center justify-between py-4">
            <div className="logo">
              <h1>
                <a href="/main">
                  Samantha <span className="accent">Ellis</span>
                </a>
              </h1>
            </div>

            <nav className="nav">
              <ul className="nav-menu flex gap-6">
                <li><a href="/main" className="nav-link">Home</a></li>
                <li><a href="/shop" className="nav-link">Shop</a></li>
                <li><a href="/gallery" className="nav-link">Gallery</a></li>
                <li><a href="/about" className="nav-link">About</a></li>
                <li><a href="/blog" className="nav-link">Blog</a></li>
                <li><a href="/contact" className="nav-link active">Contact</a></li>
              </ul>
            </nav>

            <div className="header-actions flex items-center gap-4">
              <button className="cart-toggle relative" id="cart-toggle">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="m1 1 4 4 12 2-2 6H6"></path>
                </svg>
                <span className="cart-count absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                  0
                </span>
              </button>

              <button className="hamburger flex flex-col gap-1" id="hamburger">
                <span className="block w-6 h-0.5 bg-black"></span>
                <span className="block w-6 h-0.5 bg-black"></span>
                <span className="block w-6 h-0.5 bg-black"></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Contact Content */}
      <main className="main-content contact-page flex-grow">
        <div className="container py-12">
          <div className="page-header text-center mb-12">
            <h1 className="text-4xl font-bold">Contact & Commissions</h1>
            <p className="mt-4 text-gray-600">
              If you would like to get in touch regarding a personal commission or for
              general enquiries, please use the form below and I will get back to you as
              soon as I can!
            </p>
          </div>

          <div className="contact-content grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="contact-form-section">
              <form className="contact-form space-y-6" id="contact-form">
                <div>
                  <label htmlFor="contact-name">Name (required)</label>
                  <input type="text" id="contact-name" name="name" required className="w-full border rounded px-3 py-2"/>
                </div>

                <div>
                  <label htmlFor="contact-email">Email Address (required)</label>
                  <input type="email" id="contact-email" name="email" required className="w-full border rounded px-3 py-2"/>
                </div>

                <div>
                  <label htmlFor="contact-phone">Phone Number (optional)</label>
                  <input type="tel" id="contact-phone" name="phone" className="w-full border rounded px-3 py-2"/>
                </div>

                <div>
                  <label htmlFor="contact-subject">Subject</label>
                  <select id="contact-subject" name="subject" required className="w-full border rounded px-3 py-2">
                    <option value="">Select a subject...</option>
                    <option value="general">General Enquiry</option>
                    <option value="purchase">Purchase an Original Painting</option>
                    <option value="commission">Commission Enquiry</option>
                    <option value="press">Press / Exhibition</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message">Message (required)</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="6"
                    required
                    placeholder="Please provide as much detail as possible..."
                    className="w-full border rounded px-3 py-2"
                  ></textarea>
                </div>

                <div>
                  <label htmlFor="contact-file">File Upload (optional)</label>
                  <input type="file" id="contact-file" name="file" accept="image/*,.pdf"/>
                </div>

                <button type="submit" className="btn btn--primary bg-blue-600 text-white px-6 py-2 rounded">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-section space-y-8">
              <div className="contact-info">
                <h3 className="text-xl font-semibold mb-2">Direct Contact</h3>

                <div className="mb-4">
                  <h4>Email</h4>
                  <p><a href="mailto:hello@samanthaellisart.com">hello@samanthaellisart.com</a></p>
                </div>

                <div className="mb-4">
                  <h4>Studio Location</h4>
                  <p>Northamptonshire, UK<br/>(visits by appointment only)</p>
                </div>

                <div className="mb-4">
                  <h4>Instagram</h4>
                  <p><a href="#" target="_blank">@samanthaellisart</a></p>
                </div>

                <div>
                  <h4>Gallery</h4>
                  <p><a href="/gallery">View Full Gallery</a></p>
                </div>
              </div>

              <div className="response-time">
                <h3 className="text-xl font-semibold mb-2">Response Time</h3>
                <p>
                  I aim to respond to all messages within 2–3 business days. For urgent
                  enquiries about exhibitions or press, please mark your message as
                  "Urgent" in the subject line.
                </p>
              </div>

              <div className="commission-info">
                <h3 className="text-xl font-semibold mb-2">For Commissions</h3>
                <p>
                  I'm primarily a landscape painter, focusing on, but not limited to,
                  skyscapes and starscapes. The minimum size painting that I can produce
                  is 40cm x 40cm, however if you would like something smaller please let
                  me know and I will see what I can do!
                </p>
                <p className="mt-4">
                  Every sky holds a story. I paint the stars and clouds as they appeared
                  in the moments that matter most to you - whether it's your wedding day,
                  anniversary, birth of a child, or any milestone that deserves to be
                  remembered in the stars.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer bg-gray-100 mt-12 py-8">
        <div className="container">
          <div className="footer-content grid md:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="text-lg font-semibold">Samantha Ellis Art</h3>
              <p>
                Original oil paintings inspired by the sky, stars, and history's most
                defining moments.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Quick Links</h4>
              <ul className="space-y-1">
                <li><a href="/shop">Shop</a></li>
                <li><a href="/gallery">Gallery</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Connect</h4>
              <ul className="space-y-1">
                <li><a href="mailto:hello@samanthaellisart.com">hello@samanthaellisart.com</a></li>
                <li><a href="#">@samanthaellisart</a></li>
                <li>Northamptonshire, UK</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom text-center text-gray-500 text-sm">
            <p>&copy; 2024 Samantha Ellis Art. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
