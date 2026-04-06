import { useState } from 'react'
import { X, MessageCircle } from 'lucide-react'

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Popup */}
      <div className={`transition-all duration-300 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <div className="bg-dark-700 border border-dark-500 rounded-2xl shadow-card-lg w-72 overflow-hidden">
          <div className="bg-[#25D366] px-4 py-3 flex items-center gap-3">
            <img src="/logo.jpeg" alt="Danny Vibes" className="w-10 h-10 rounded-full object-cover ring-2 ring-white/30" />
            <div>
              <p className="font-heading text-white text-sm">Danny Vibes Shawarma</p>
              <p className="font-body text-white/80 text-xs">Usually replies in minutes 🌯</p>
            </div>
          </div>
          <div className="p-4">
            <div className="bg-dark-600 rounded-xl p-3 mb-4">
              <p className="font-body text-sm text-gray-200 leading-relaxed">
                Hey! Ready to order the best shawarma in town? 🔥 Tap below to chat with us now!
              </p>
            </div>
            <a
              href="https://wa.me/2348012345678?text=Hi%20Danny%20Vibes!%20I%20want%20to%20order%20shawarma%20🌯"
              target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20b858] text-white font-heading py-2.5 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Order on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20b858] shadow-2xl flex items-center justify-center transition-all hover:-translate-y-0.5"
      >
        {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
        {!open && <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />}
      </button>
    </div>
  )
}
