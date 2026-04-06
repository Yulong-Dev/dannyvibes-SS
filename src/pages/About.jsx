import { Link } from 'react-router-dom'
import { CheckCircle, Flame, Heart, Award } from 'lucide-react'

const highlights = [
  { value: '5+',     label: 'Years Serving', emoji: '🗓️' },
  { value: '10K+',   label: 'Happy Customers', emoji: '😍' },
  { value: '100%',   label: 'Fresh Daily',   emoji: '🥬' },
  { value: '4.9⭐',  label: 'Customer Rating', emoji: '⭐' },
]

const values = [
  { icon: Flame,  emoji: '🔥', title: 'Passion for Flavour', desc: 'Danny started with one mission: create the most flavourful shawarma this city has ever tasted. That passion hasn\'t changed.' },
  { icon: Heart,  emoji: '❤️', title: 'Made with Love',       desc: 'Every wrap is made by hand, seasoned with care, and prepared fresh for each order. No shortcuts, no compromises.' },
  { icon: Award,  emoji: '🏆', title: 'Quality First',        desc: 'We use only premium meats, fresh vegetables, and carefully sourced spices. If it\'s not good enough for Danny, it\'s not good enough for you.' },
]

const kitchenImages = [
  'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=75',
  'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=75',
  'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600&q=75',
]

export default function About() {
  return (
    <div className="page-enter">
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-dark-800 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=70')` }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-fire-gradient" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-tag">🌯 Our Story</span>
          <h1 className="section-title">The Danny Vibes Story</h1>
          <p className="font-body text-gray-400 mt-3 max-w-xl leading-relaxed">
            From a small street stand to your favourite shawarma spot — this is how Danny Vibes became a legend.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20 lg:py-28 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Logo + image */}
            <div className="reveal relative">
              <div className="relative rounded-2xl overflow-hidden aspect-square max-w-md mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80"
                  alt="Danny Vibes Kitchen"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-dark-900/40" />
              </div>
              {/* Logo overlay */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full overflow-hidden ring-4 ring-fire-500 shadow-fire-lg bg-dark-900">
                <img src="/logo.jpeg" alt="Danny Vibes" className="w-full h-full object-cover" />
              </div>
              {/* Fire badge */}
              <div className="absolute top-4 left-4 bg-fire-gradient text-white font-heading px-4 py-2 rounded-full shadow-fire text-sm">
                🔥 Since 2019
              </div>
            </div>

            {/* Story text */}
            <div className="reveal reveal-delay-2 mt-8 lg:mt-0">
              <span className="section-tag">How It All Started</span>
              <h2 className="section-title text-3xl md:text-4xl mb-4">From a Dream to Your Plate</h2>
              <div className="space-y-4 font-body text-gray-400 leading-relaxed">
                <p>
                  It started in 2019 with a small charcoal grill, a recipe from Danny's grandmother, and an unshakeable belief that the people of Lagos deserved better shawarma.
                </p>
                <p>
                  Danny spent years perfecting his spice blend — mixing Middle Eastern tradition with West African boldness. Friends kept telling him, <span className="text-fire-400 font-semibold">"Danny, this needs to be a business."</span> So he listened.
                </p>
                <p>
                  He started at street markets, wrapping shawarmas by hand until midnight. Word spread fast. Lines formed. People drove across the city just to taste the wrap everyone was talking about.
                </p>
                <p>
                  Today, Danny Vibes Shawarma serves thousands of happy customers every week — but every single wrap is still made with the same love, passion, and obsession with flavour that Danny put into that very first one.
                </p>
              </div>

              <ul className="mt-8 space-y-3">
                {['100% fresh ingredients every morning', 'Made-to-order, never pre-wrapped', 'Danny\'s secret spice blend in every wrap', 'Fast 15-minute prep guaranteed'].map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-fire-500 flex-shrink-0" />
                    <span className="font-body text-sm text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-fire-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {highlights.map((h, i) => (
              <div key={h.label} className={`reveal reveal-delay-${i + 1}`}>
                <div className="text-3xl mb-2">{h.emoji}</div>
                <div className="font-display text-4xl text-white">{h.value}</div>
                <div className="font-body text-sm text-white/70 uppercase tracking-wider mt-1">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen section */}
      <section className="py-20 lg:py-28 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <span className="section-tag">🍳 Behind the Wrap</span>
            <h2 className="section-title">Fresh From Our Kitchen</h2>
            <p className="font-body text-gray-400 mt-3 max-w-xl mx-auto">
              Take a peek at where the magic happens. Every wrap starts here — with fresh ingredients and serious skill.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {kitchenImages.map((src, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} rounded-2xl overflow-hidden aspect-video group`}>
                <img
                  src={src}
                  alt={`Kitchen ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-dark-900 spice-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <span className="section-tag">What Drives Us</span>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {values.map((v, i) => (
              <div key={v.title} className={`reveal reveal-delay-${i + 1} bg-dark-800 border border-dark-600 rounded-2xl p-8 text-center hover:-translate-y-2 hover:shadow-fire/20 hover:shadow-lg hover:border-fire-500/40 transition-all`}>
                <div className="text-4xl mb-4">{v.emoji}</div>
                <h3 className="font-heading text-xl text-white mb-3">{v.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dark-800 border-t border-dark-700 text-center">
        <img src="/logo.jpeg" alt="" className="w-20 h-20 rounded-full mx-auto mb-4 ring-4 ring-fire-500/60 shadow-fire object-cover animate-float" />
        <h3 className="font-heading text-2xl text-white mb-2">Ready to Taste the Story?</h3>
        <p className="font-body text-gray-400 text-sm mb-6">Order now and experience what 10,000+ customers are raving about.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/2348012345678" target="_blank" rel="noreferrer" className="btn-fire px-8">
            🌯 Order Now
          </a>
          <Link to="/menu" className="btn-dark px-8">View Menu</Link>
        </div>
      </section>
    </div>
  )
}
