import { useState } from 'react'
import MenuCard from '../components/MenuCard'
import { menuItems, categories } from '../data'
import { Search } from 'lucide-react'

export default function Menu() {
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = menuItems.filter(item => {
    const matchCat    = active === 'All' || item.category === active
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="relative pt-32 pb-16 bg-dark-800 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=1200&q=70')` }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-fire-gradient" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div>
            <span className="section-tag">🌯 Fresh Every Day</span>
            <h1 className="section-title">Our Full Menu</h1>
            <p className="font-body text-gray-400 mt-2 max-w-lg">
              Every item is freshly made to order. Pick your favourite or try the Danny Special — you won't regret it.
            </p>
          </div>
          {/* Logo */}
          <img src="/logo.jpeg" alt="Danny Vibes" className="w-20 h-20 rounded-full object-cover ring-4 ring-fire-500/50 shadow-fire hidden md:block animate-float" />
        </div>
      </section>

      {/* Filter bar */}
      <section className="bg-dark-900 border-b border-dark-700 sticky top-[4rem] md:top-[5rem] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          {/* Search */}
          <div className="flex items-center gap-2 bg-dark-700 border border-dark-600 rounded-full px-4 py-2 w-full sm:max-w-xs">
            <Search className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search menu..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent font-body text-sm text-white outline-none placeholder:text-gray-500 flex-1"
            />
          </div>

          {/* Category pills */}
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`font-body text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 ${
                  active === cat
                    ? 'bg-fire-gradient text-white shadow-fire'
                    : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-600 hover:border-fire-500/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 bg-dark-900 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-body text-sm text-gray-600 mb-7">
            Showing <span className="text-fire-400 font-semibold">{filtered.length}</span> items
          </p>

          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item, i) => (
                <div key={item.id} className={`reveal reveal-delay-${Math.min((i % 4) + 1, 5)}`}>
                  <MenuCard item={item} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🤔</div>
              <h3 className="font-heading text-xl text-gray-400 mb-2">No items found</h3>
              <p className="font-body text-sm text-gray-600 mb-4">Try a different search or category</p>
              <button onClick={() => { setActive('All'); setSearch('') }} className="btn-fire text-sm">Show All Items</button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-dark-800 border-t border-dark-700 text-center">
        <img src="/logo.jpeg" alt="" className="w-16 h-16 rounded-full mx-auto mb-4 ring-2 ring-fire-500/40 object-cover" />
        <h3 className="font-heading text-2xl text-white mb-2">Can't decide? Get the Danny Special!</h3>
        <p className="font-body text-gray-400 text-sm mb-5">Our signature wrap with fries inside + secret sauce. Trust us on this one. 🔥</p>
        <a
          href="https://wa.me/2348012345678?text=Hi!%20I%20want%20to%20order%20the%20Danny%20Special%20Wrap!"
          target="_blank" rel="noreferrer"
          className="btn-fire px-8"
        >
          Order Danny Special 🌯
        </a>
      </section>
    </div>
  )
}
