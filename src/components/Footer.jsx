import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    Product: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Add Product', path: '/add-product' },
      { label: 'Investor Pitch', path: '/investor-pitch' },
      { label: 'Selling Guidance', path: '/guidance' },
    ],
    Company: [
      { label: 'About Us', path: '/#about' },
      { label: 'Our Mission', path: '/#mission' },
      { label: 'Impact', path: '/#impact' },
      { label: 'Contact', path: '/#contact' },
    ],
    Support: [
      { label: 'Login', path: '/login' },
      { label: 'Sign Up', path: '/login' },
      { label: 'FAQ', path: '/#faq' },
      { label: 'Privacy Policy', path: '/#privacy' },
    ],
  }

  return (
    <footer className="bg-white border-t border-yellow-100">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-green-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-yellow-600 to-green-600 bg-clip-text text-transparent">
                KalaMitra
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Empowering Indian sustainable creators to grow their craft into thriving businesses. 
              Where tradition meets opportunity.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {['𝕏', 'in', 'f', '▶'].map((icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-50 to-green-50 border border-yellow-100 flex items-center justify-center text-sm text-gray-500 hover:from-yellow-100 hover:to-green-100 hover:text-green-700 hover:border-green-200 transition-all duration-200 hover:scale-105"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold text-gray-800 mb-4 uppercase tracking-wider">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="text-sm text-gray-500 hover:text-green-600 transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Strip */}
      <div className="border-t border-yellow-100 bg-gradient-to-r from-yellow-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600 font-medium">
              🌿 Join 5,000+ creators growing with KalaMitra
            </p>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 sm:w-64 px-4 py-2 text-sm rounded-xl border border-yellow-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent placeholder-gray-400"
              />
              <button className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-yellow-500 to-green-500 rounded-xl hover:from-yellow-600 hover:to-green-600 shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-yellow-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
            <p>© {currentYear} KalaMitra. All rights reserved. Made with 🧡 for Indian Creators.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-green-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-green-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-green-600 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
