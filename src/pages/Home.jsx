import { Link } from 'react-router-dom'
import { Star, Flame, Clock, Wallet, Leaf, ArrowRight, ChevronDown } from 'lucide-react'
import MenuCard from '../components/MenuCard'
import { featured, reviews } from '../data'

/* ── Hero ─────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* BG image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1561651823-34feb02250e4?w=1800&q=80')` }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/96 via-dark-900/80 to-dark-900/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
      <div className="absolute inset-0 spice-bg opacity-40" />

      {/* Decorative fire line */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-fire-gradient" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="max-w-2xl">

          {/* Logo badge */}
          <div className="flex items-center gap-3 mb-8 animate-fade-in">
            <img
              src="/logo.jpeg"
              alt="Danny Vibes"
              className="w-16 h-16 rounded-full object-cover ring-4 ring-fire-500/60 shadow-fire animate-float"
            />
            <div>
              <span className="font-body text-xs text-fire-400 uppercase tracking-[0.25em] block">Welcome to</span>
              <span className="font-heading text-2xl text-white">Danny Vibes Shawarma</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white uppercase leading-none mb-4 animate-fade-up">
            The Best
            <br />
            <span className="text-fire-glow">Shawarma</span>
            <br />
            In Town
          </h1>

          <p className="font-body text-lg text-gray-300 leading-relaxed mb-8 max-w-md animate-fade-up" style={{ animationDelay: '0.15s' }}>
            Fresh, delicious, and packed with bold flavour — every wrap is made to order with premium ingredients and Danny's legendary secret spice blend.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/menu" className="btn-fire text-base px-8 py-4">
              🌯 View Menu
            </Link>
            <a
              href="https://wa.me/2348012345678?text=Hi!%20I%20want%20to%20order%20shawarma"
              target="_blank" rel="noreferrer"
              className="btn-outline-fire text-base px-8 py-4"
            >
              Order Now
            </a>
          </div>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 animate-fade-up" style={{ animationDelay: '0.45s' }}>
            {[['🌯', '10,000+', 'Wraps Served'], ['⭐', '4.9', 'Rating'], ['⚡', '15 Min', 'Prep Time']].map(([emoji, val, label]) => (
              <div key={label} className="flex items-center gap-3 bg-white/8 backdrop-blur border border-white/10 rounded-xl px-4 py-3">
                <span className="text-2xl">{emoji}</span>
                <div>
                  <div className="font-heading text-xl text-fire-300 leading-none">{val}</div>
                  <div className="font-body text-xs text-gray-400 mt-0.5">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={() => document.querySelector('#featured')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500 hover:text-fire-400 transition-colors"
      >
        <span className="font-body text-xs uppercase tracking-widest">See Menu</span>
        <ChevronDown className="w-5 h-5 animate-bounce-sm" />
      </button>
    </section>
  )
}

/* ── Featured Menu ────────────────────────────── */
function FeaturedMenu() {
  return (
    <section id="featured" className="py-20 lg:py-28 bg-dark-800 spice-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12 reveal">
          <div>
            <span className="section-tag">🔥 Hot Right Now</span>
            <h2 className="section-title">Our Fan Favourites</h2>
          </div>
          <Link to="/menu" className="btn-outline-fire text-sm self-start sm:self-auto flex-shrink-0">
            Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((item, i) => (
            <div key={item.id} className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}>
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Why Choose Us ───────────────────────────── */
const perks = [
  { icon: Leaf,   emoji: '🥬', title: 'Fresh Ingredients',  desc: 'We source premium veggies, meats, and spices daily. No freezer shortcuts — ever.' },
  { icon: Clock,  emoji: '⚡', title: 'Fast Preparation',    desc: 'From order to your hands in under 15 minutes. Hot, fresh, and worth the wait.' },
  { icon: Wallet, emoji: '💰', title: 'Affordable Prices',   desc: 'Big flavour, fair prices. You get more shawarma for less — that\'s the Danny Vibes way.' },
  { icon: Flame,  emoji: '🔥', title: 'Unreal Flavours',    desc: 'Danny\'s secret spice blend has kept customers coming back for years. One bite and you\'ll know.' },
]

function WhyUs() {
  return (
    <section className="py-20 lg:py-28 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 stripe-bg opacity-60" />
      {/* Big logo watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <img src="/logo.jpeg" alt="" className="w-96 h-96 object-cover rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <span className="section-tag">⭐ Why We're Different</span>
            <h2 className="section-title mb-4">Why Everyone Loves Danny Vibes</h2>
            <p className="font-body text-gray-400 leading-relaxed mb-8 text-lg">
              We don't just make shawarma — we craft an experience. Every wrap tells a story of fresh ingredients, bold spices, and genuine passion for good food.
            </p>
            <a
              href="https://wa.me/2348012345678?text=I%20want%20to%20try%20Danny%20Vibes%20Shawarma!"
              target="_blank" rel="noreferrer"
              className="btn-fire"
            >
              🌯 Order Your First Wrap
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {perks.map((p, i) => (
              <div
                key={p.title}
                className={`reveal reveal-delay-${i + 1} bg-dark-700 border border-dark-600 rounded-2xl p-6 hover:border-fire-500/50 hover:-translate-y-1 hover:shadow-fire/20 hover:shadow-lg transition-all duration-300`}
              >
                <div className="text-3xl mb-4">{p.emoji}</div>
                <h3 className="font-heading text-white text-base mb-2">{p.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Reviews ─────────────────────────────────── */
function Reviews() {
  return (
    <section className="py-20 lg:py-28 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <span className="section-tag">💬 Real Talk</span>
          <h2 className="section-title">What Our Customers Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {reviews.map((r, i) => (
            <div
              key={r.id}
              className={`reveal reveal-delay-${i + 1} bg-dark-700 border border-dark-600 rounded-2xl p-7 hover:-translate-y-1 hover:border-fire-500/40 transition-all duration-300`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-fire-400 fill-fire-400" />
                ))}
              </div>
              <p className="font-body text-gray-300 text-sm leading-relaxed mb-6 italic">"{r.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-dark-600">
                <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full ring-2 ring-fire-500/40" />
                <div>
                  <div className="font-heading text-sm text-white">{r.name}</div>
                  <div className="font-body text-xs text-gray-500">{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── CTA ─────────────────────────────────────── */
function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=1600&q=80')` }}
      />
      <div className="absolute inset-0 bg-dark-900/90" />
      <div className="absolute inset-0 bg-fire-gradient opacity-10" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center reveal">
        {/* Logo */}
        <img
          src="/logo.jpeg"
          alt="Danny Vibes"
          className="w-24 h-24 rounded-full object-cover ring-4 ring-fire-500/60 shadow-fire mx-auto mb-6 animate-float"
        />
        <span className="section-tag">Don't Wait</span>
        <h2 className="section-title mb-4">Hungry? Order Your<br /><span className="text-fire-glow">Shawarma Now!</span></h2>
        <p className="font-body text-gray-400 text-lg mb-8 leading-relaxed">
          Hot, fresh, and packed with flavour — your favourite wrap is just a WhatsApp message away. Order now and experience the Danny Vibes difference!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://wa.me/2348012345678?text=Hi!%20I%20want%20to%20order%20shawarma%20now!"
            target="_blank" rel="noreferrer"
            className="btn-fire px-8 py-4 text-base"
          >
            🌯 Order on WhatsApp
          </a>
          <Link to="/menu" className="btn-dark px-8 py-4 text-base">
            Browse Full Menu
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="page-enter">
      <Hero />
      <FeaturedMenu />
      <WhyUs />
      <Reviews />
      <CTA />
    </div>
  )
}
