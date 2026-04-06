import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, ShoppingBag } from 'lucide-react'

const links = [
  { to: '/',        label: 'Home' },
  { to: '/menu',    label: 'Menu' },
  { to: '/about',   label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-dark-900/97 backdrop-blur-md shadow-2xl' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-fire-500/60 group-hover:ring-fire-400 transition-all shadow-fire">
            <img src="/logo.jpeg" alt="Danny Vibes Shawarma" className="w-full h-full object-cover" />
          </div>
          <div className="hidden sm:block">
            <span className="font-heading text-lg text-white leading-none block">Danny Vibes</span>
            <span className="font-body text-[10px] text-fire-400 uppercase tracking-[0.2em]">Shawarma</span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to} to={to} end={to === '/'}
              className={({ isActive }) =>
                `relative font-body font-600 text-sm px-4 py-2 rounded-full transition-all duration-200 group ${
                  isActive ? 'text-fire-400 bg-fire-500/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Order Now CTA */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/2348012345678?text=Hi!%20I%20want%20to%20order%20shawarma"
            target="_blank" rel="noreferrer"
            className="btn-fire text-sm px-5 py-2.5"
          >
            <ShoppingBag className="w-4 h-4" /> Order Now
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-fire-500/10 transition-colors"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden bg-dark-800 border-t border-dark-600 overflow-hidden transition-all duration-300 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-4 py-4 space-y-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to} to={to} end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl font-body font-semibold text-sm transition-colors ${
                  isActive ? 'bg-fire-500/15 text-fire-400 border-l-2 border-fire-500' : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <a
            href="https://wa.me/2348012345678?text=Hi!%20I%20want%20to%20order"
            target="_blank" rel="noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 mt-3 btn-fire w-full py-3"
          >
            <ShoppingBag className="w-4 h-4" /> Order Now on WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
