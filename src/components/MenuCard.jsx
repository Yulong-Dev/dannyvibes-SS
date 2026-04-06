const tagColors = {
  'Best Seller':   'bg-fire-500 text-white',
  'Fan Favourite': 'bg-chili-500 text-white',
  'Special':       'bg-yellow-500 text-dark-900',
  '🔥 Hot':        'bg-red-600 text-white',
  'Veggie':        'bg-green-600 text-white',
  '⭐ Signature':  'bg-yellow-400 text-dark-900',
  'Full Meal':     'bg-fire-600 text-white',
  'Family Size':   'bg-purple-600 text-white',
  'Value Deal':    'bg-emerald-600 text-white',
  'Quick Meal':    'bg-blue-600 text-white',
}

export default function MenuCard({ item }) {
  const { name, desc, price, tag, image } = item

  return (
    <div className="menu-card group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent" />
        {tag && (
          <span className={`absolute top-3 left-3 text-xs font-body font-bold px-2.5 py-1 rounded-full ${tagColors[tag] || 'bg-fire-500 text-white'}`}>
            {tag}
          </span>
        )}
        <div className="absolute bottom-3 right-3">
          <span className="font-heading text-xl text-fire-300 drop-shadow-lg">
            ₦{price.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading text-lg text-white mb-2 group-hover:text-fire-400 transition-colors">
          {name}
        </h3>
        <p className="font-body text-sm text-gray-400 leading-relaxed mb-4 flex-1">{desc}</p>
        <a
          href="https://wa.me/2348012345678?text=Hi!%20I%20want%20to%20order%20a%20${encodeURIComponent(name)}"
          target="_blank" rel="noreferrer"
          className="flex items-center justify-center gap-2 btn-fire text-sm py-2.5 w-full"
        >
          Order This 🌯
        </a>
      </div>
    </div>
  )
}
