export default function BubblesWaterWebsite() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black tracking-wider text-cyan-400">
            BUBBLES WATER
          </h1>

          <div className="hidden md:flex gap-8 text-sm uppercase tracking-wide">
            <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#services" className="hover:text-cyan-400 transition">Services</a>
            <a href="#gallery" className="hover:text-cyan-400 transition">Gallery</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-black"></div>

        {/* Animated Bubbles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-cyan-400/30 blur-xl animate-bounce"></div>
          <div className="absolute top-60 right-24 w-52 h-52 rounded-full bg-blue-500/20 blur-2xl animate-pulse"></div>
          <div className="absolute bottom-20 left-1/3 w-44 h-44 rounded-full bg-cyan-300/20 blur-2xl animate-bounce"></div>
          <div className="absolute bottom-40 right-1/4 w-24 h-24 rounded-full bg-white/10 blur-lg animate-ping"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.4em] text-cyan-400 mb-4 text-sm">
              Kenya's Trusted Purified Water Company
            </p>

            <h1 className="text-6xl lg:text-8xl font-black leading-tight mb-6">
              BUBBLES
              <span className="block text-cyan-400">WATER</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
              Premium purified drinking water designed for homes, offices, hotels, restaurants, schools, and events. Safe, refreshing, and professionally delivered.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-2xl bg-cyan-400 text-black font-bold hover:scale-105 transition duration-300 shadow-2xl shadow-cyan-500/30">
                Order Water
              </button>

              <button className="px-8 py-4 rounded-2xl border border-cyan-400 hover:bg-cyan-400 hover:text-black transition duration-300">
                View Services
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <h3 className="text-3xl font-bold text-cyan-400">24/7</h3>
                <p className="text-gray-400">Fast Delivery</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">99%</h3>
                <p className="text-gray-400">Purity Guarantee</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">5★</h3>
                <p className="text-gray-400">Customer Rated</p>
              </div>
            </div>
          </div>

          {/* 3D Bottle */}
          <div className="relative flex justify-center">
            <div className="relative w-80 h-[520px] rounded-[50px] bg-gradient-to-b from-cyan-300 via-cyan-500 to-blue-900 p-4 rotate-6 shadow-[0_0_80px_rgba(34,211,238,0.5)] hover:rotate-0 transition duration-700">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-12 rounded-b-2xl bg-white/60"></div>

              <div className="w-full h-full rounded-[40px] bg-gradient-to-b from-white/20 to-transparent backdrop-blur-xl flex items-center justify-center border border-white/20">
                <div className="text-center">
                  <h2 className="text-5xl font-black tracking-widest">BUBBLES</h2>
                  <p className="mt-4 text-lg">Premium Purified Water</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Page Section */}
      <section id="about" className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-8">About Bubbles Water</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Bubbles Water Limited is committed to providing clean, healthy, and refreshing purified water to homes and businesses across Kenya.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6">
              Our advanced purification systems remove harmful contaminants while preserving freshness and quality. We believe everyone deserves access to safe drinking water.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                <h3 className="text-4xl font-black text-cyan-400">10K+</h3>
                <p className="text-gray-400 mt-2">Happy Customers</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                <h3 className="text-4xl font-black text-cyan-400">100%</h3>
                <p className="text-gray-400 mt-2">Quality Checked</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-900/30 border border-white/10 rounded-[40px] p-10 backdrop-blur-xl shadow-2xl shadow-cyan-500/10">
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed mb-8">
              To become Kenya’s leading trusted supplier of purified drinking water through innovation, reliability, and excellent customer service.
            </p>

            <ul className="space-y-4 text-gray-300">
              <li>✔ Certified purification standards</li>
              <li>✔ Affordable water supply solutions</li>
              <li>✔ Reliable corporate delivery services</li>
              <li>✔ Eco-conscious operations</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-400 text-lg mb-16">
            Reliable purified water solutions for every need.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-3 transition duration-500 backdrop-blur-lg">
              <div className="text-5xl mb-4">💧</div>
              <h3 className="text-2xl font-bold mb-4">Home Delivery</h3>
              <p className="text-gray-400">
                Fresh purified water delivered directly to your home anytime you need it.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-3 transition duration-500 backdrop-blur-lg">
              <div className="text-5xl mb-4">🏢</div>
              <h3 className="text-2xl font-bold mb-4">Office Supply</h3>
              <p className="text-gray-400">
                Keep your staff hydrated with reliable office water delivery packages.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-3 transition duration-500 backdrop-blur-lg">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold mb-4">Events & Catering</h3>
              <p className="text-gray-400">
                Bulk purified water supply for events, meetings, hotels, and celebrations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 px-6 bg-gradient-to-b from-gray-950 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Our Gallery</h2>
            <p className="text-gray-400 text-lg">
              Premium branding and professional purified water services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40">
              <img
                src="https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=1200&auto=format&fit=crop"
                alt="Purified Water Bottles"
                className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40">
              <img
                src="https://images.unsplash.com/photo-1502740479091-635887520276?q=80&w=1200&auto=format&fit=crop"
                alt="Glass of Water"
                className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop"
                alt="Premium Water Bottles"
                className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40">
              <img
                src="https://images.unsplash.com/photo-1495774539583-885e02cca8c2?q=80&w=1200&auto=format&fit=crop"
                alt="Fresh Purified Water"
                className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40">
              <img
                src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=1200&auto=format&fit=crop"
                alt="Purified Water"
                className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40 p-2 bg-white">
              <iframe
                title="Bubbles Water Location"
                src="https://maps.google.com/maps?q=PR8F%2BJC7%20Moi%20Ave%20Nairobi&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-72 rounded-[24px]"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-cyan-500/10 blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl lg:text-7xl font-black mb-8">
            Contact Bubbles Water
          </h2>

          <p className="text-xl text-gray-300 mb-10">
            Reach out for orders, partnerships, or water delivery inquiries.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10 text-left">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-400 transition duration-300">
              <h3 className="font-bold text-cyan-400 mb-2 text-xl">Phone</h3>
              <p className="text-gray-300">0729 667 102</p>
              <p className="text-gray-500 text-sm mt-2">Available 24/7 for orders</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-400 transition duration-300">
              <h3 className="font-bold text-cyan-400 mb-2 text-xl">WhatsApp</h3>
              <p className="text-gray-300">0729 667 102</p>
              <p className="text-gray-500 text-sm mt-2">Chat with us anytime on WhatsApp</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-400 transition duration-300">
              <h3 className="font-bold text-cyan-400 mb-2 text-xl">Location</h3>
              <p className="text-gray-300">PR8F+JC7, Moi Ave, Nairobi</p>
              <p className="text-gray-500 text-sm mt-2">Fast delivery across the city</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-xl max-w-3xl mx-auto mb-10">
            <h3 className="text-3xl font-bold mb-6 text-cyan-400">Send Us a Message</h3>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />
            </div>

            <textarea
              placeholder="Write your message here..."
              rows="5"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 mb-4"
            ></textarea>

            <button className="w-full px-8 py-4 rounded-2xl bg-cyan-400 text-black font-black hover:scale-[1.02] transition duration-300 shadow-xl shadow-cyan-500/20">
              Send Message
            </button>
          </div>

          <button className="px-10 py-5 rounded-2xl bg-cyan-400 text-black font-black text-lg hover:scale-110 transition duration-300 shadow-2xl shadow-cyan-500/40">
            Place Your Order
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-500">
        <p>© 2026 Bubbles Water Limited — Pure Water. Better Living.</p>
      </footer>
    </div>
  );
}
