import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-700">
      {/* Hot strip */}
      <div className="bg-fire-gradient py-3">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-heading text-white text-lg">🌯 Craving shawarma right now?</p>
          <a
            href="https://wa.me/2348012345678?text=I%20want%20to%20order%20shawarma!"
            target="_blank" rel="noreferrer"
            className="bg-white text-fire-600 font-heading font-bold px-5 py-2 rounded-full text-sm hover:bg-fire-50 transition-colors flex-shrink-0"
          >
            Order on WhatsApp →
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <img src="/logo.jpeg" alt="Danny Vibes" className="w-12 h-12 rounded-full object-cover ring-2 ring-fire-500/50" />
              <div>
                <span className="font-heading text-xl text-white block">Danny Vibes</span>
                <span className="font-body text-xs text-fire-400 uppercase tracking-wider">Shawarma</span>
              </div>
            </Link>
            <p className="font-body text-sm text-gray-500 leading-relaxed mb-5">
              The best shawarma in town — made fresh daily with premium ingredients and Danny's secret spice blend. Come taste the vibe! 🔥
            </p>
            <div className="flex gap-2">
              {[
                { Icon: Facebook,  href: '#', bg: 'hover:bg-blue-600' },
                { Icon: Twitter,   href: '#', bg: 'hover:bg-sky-500' },
                { Icon: Instagram, href: '#', bg: 'hover:bg-pink-600' },
                { Icon: Youtube,   href: '#', bg: 'hover:bg-red-600' },
              ].map(({ Icon, href, bg }) => (
                <a key={bg} href={href} className={`w-9 h-9 rounded-xl bg-dark-700 border border-dark-600 flex items-center justify-center ${bg} hover:border-transparent transition-all`}>
                  <Icon className="w-4 h-4 text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-base text-fire-400 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/menu', 'Menu'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="font-body text-sm text-gray-500 hover:text-fire-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-fire-700 group-hover:bg-fire-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu highlights */}
          <div>
            <h4 className="font-heading text-base text-fire-400 mb-5">Our Specialties</h4>
            <ul className="space-y-3">
              {['Chicken Shawarma', 'Beef Shawarma', 'Danny Special Wrap', 'Mixed Shawarma', 'Shawarma Platter', 'Fries Combo'].map((item) => (
                <li key={item}>
                  <Link to="/menu" className="font-body text-sm text-gray-500 hover:text-fire-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-fire-700 group-hover:bg-fire-400 transition-colors" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-base text-fire-400 mb-5">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-fire-500 mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-gray-500">12 Shawarma Lane, Lekki Phase 1, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-fire-500 flex-shrink-0" />
                <a href="tel:+2348012345678" className="font-body text-sm text-gray-500 hover:text-fire-400 transition-colors">+234 801 234 5678</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-fire-500 flex-shrink-0" />
                <a href="mailto:hello@dannyvibesshawarma.com" className="font-body text-sm text-gray-500 hover:text-fire-400 transition-colors">hello@dannyvibesshawarma.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-fire-500 mt-0.5 flex-shrink-0" />
                <div className="font-body text-sm text-gray-500">
                  <p>Mon – Sat: 11:00 AM – 11:00 PM</p>
                  <p>Sunday: 12:00 PM – 10:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-700 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="font-body text-xs text-gray-600">© {new Date().getFullYear()} Danny Vibes Shawarma. All rights reserved. Made with 🌯 and 🔥</p>
          <p className="font-body text-xs text-gray-600">Designed with love for the love of shawarma</p>
        </div>
      </div>
    </footer>
  )
}
