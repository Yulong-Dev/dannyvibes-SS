import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react'

const info = [
  { icon: MapPin,  label: 'Address',        lines: ['12 Shawarma Lane, Lekki Phase 1', 'Lagos, Nigeria'], href: 'https://maps.google.com' },
  { icon: Phone,   label: 'Phone / WhatsApp', lines: ['+234 801 234 5678', 'Call or WhatsApp us anytime'],  href: 'tel:+2348012345678' },
  { icon: Mail,    label: 'Email',           lines: ['hello@dannyvibesshawarma.com', 'We reply within a few hours'], href: 'mailto:hello@dannyvibesshawarma.com' },
  { icon: Clock,   label: 'Opening Hours',   lines: ['Mon – Sat: 11:00 AM – 11:00 PM', 'Sunday: 12:00 PM – 10:00 PM'], href: null },
]

function ContactForm() {
  const [form, setForm]         = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1200)
  }

  return (
    <div className="bg-dark-800 border border-dark-600 rounded-2xl p-7 md:p-9">
      <h3 className="font-heading text-2xl text-white mb-1">Send Us a Message</h3>
      <p className="font-body text-sm text-gray-500 mb-7">We'll get back to you as soon as possible 🌯</p>

      {submitted ? (
        <div className="text-center py-10">
          <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <h4 className="font-heading text-xl text-white mb-2">Message Received! 🎉</h4>
          <p className="font-body text-sm text-gray-400 max-w-xs mx-auto mb-6">
            Thanks <strong className="text-fire-400">{form.name}</strong>! We'll reach out shortly. Or just WhatsApp us for faster help!
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',message:'' }) }}
              className="btn-dark text-sm"
            >
              Send Another
            </button>
            <a
              href="https://wa.me/2348012345678"
              target="_blank" rel="noreferrer"
              className="btn-fire text-sm"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block font-body text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Your Name *</label>
              <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Chioma Adeyemi" className="input-dark" />
            </div>
            <div>
              <label className="block font-body text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Phone Number</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+234 800 000 0000" className="input-dark" />
            </div>
          </div>
          <div>
            <label className="block font-body text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address *</label>
            <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" className="input-dark" />
          </div>
          <div>
            <label className="block font-body text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Your Message *</label>
            <textarea
              name="message" rows={5} required
              value={form.message} onChange={handleChange}
              placeholder="Tell us about your order, feedback, or ask us anything..."
              className="input-dark resize-none"
            />
          </div>
          <button
            type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-2 btn-fire py-4 disabled:opacity-70"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/>
                </svg>
                Sending...
              </>
            ) : (
              <><Send className="w-4 h-4" /> Send Message</>
            )}
          </button>
          <p className="font-body text-xs text-center text-gray-600">
            For faster response, WhatsApp us directly at +234 801 234 5678
          </p>
        </form>
      )}
    </div>
  )
}

export default function Contact() {
  return (
    <div className="page-enter">
      {/* Header */}
      <section className="relative pt-32 pb-16 bg-dark-800 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200&q=70')` }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-fire-gradient" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-tag">📍 Reach Us</span>
          <h1 className="section-title">Get In Touch</h1>
          <p className="font-body text-gray-400 mt-3 max-w-lg">Questions, feedback, or just want to rave about our shawarma? We'd love to hear from you!</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-dark-900 spice-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* Form */}
            <div className="lg:col-span-3 reveal">
              <ContactForm />
            </div>

            {/* Info */}
            <div className="lg:col-span-2 reveal reveal-delay-2">
              {/* Logo card */}
              <div className="flex items-center gap-4 bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-5">
                <img src="/logo.jpeg" alt="Danny Vibes" className="w-16 h-16 rounded-full ring-2 ring-fire-500/60 object-cover shadow-fire" />
                <div>
                  <div className="font-heading text-lg text-white">Danny Vibes Shawarma</div>
                  <div className="font-body text-xs text-fire-400">🌯 Best Shawarma in Town</div>
                  <div className="flex gap-1 mt-1">
                    {Array(5).fill(0).map((_, i) => (
                      <span key={i} className="text-fire-400 text-xs">★</span>
                    ))}
                    <span className="font-body text-xs text-gray-500 ml-1">4.9/5</span>
                  </div>
                </div>
              </div>

              <h3 className="font-heading text-lg text-white mb-4">Contact Details</h3>
              <div className="space-y-3">
                {info.map(({ icon: Icon, label, lines, href }) => {
                  const Wrap = href ? 'a' : 'div'
                  return (
                    <Wrap
                      key={label}
                      href={href}
                      target={href?.startsWith('http') ? '_blank' : undefined}
                      rel={href?.startsWith('http') ? 'noreferrer' : undefined}
                      className="flex items-start gap-4 bg-dark-800 border border-dark-600 rounded-xl p-4 hover:border-fire-500/50 hover:bg-dark-700 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-fire-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-fire-500/20 transition-colors">
                        <Icon className="w-5 h-5 text-fire-400" />
                      </div>
                      <div>
                        <p className="font-body text-xs font-bold text-fire-400 uppercase tracking-wider">{label}</p>
                        {lines.map(l => <p key={l} className="font-body text-sm text-gray-300 mt-0.5">{l}</p>)}
                      </div>
                    </Wrap>
                  )
                })}

                {/* WhatsApp highlight */}
                <a
                  href="https://wa.me/2348012345678?text=Hi%20Danny!%20I%20want%20to%20order%20🌯"
                  target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl p-4 hover:bg-[#25D366]/20 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-body text-xs font-bold text-[#25D366] uppercase tracking-wider">WhatsApp Order</p>
                    <p className="font-body text-sm text-gray-300 mt-0.5">Tap to order instantly on WhatsApp</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t-4 border-fire-600">
        <div className="relative h-80 lg:h-96">
          <iframe
            title="Danny Vibes Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7282!2d3.4469599999999997!3d6.4310!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf53280e7648d%3A0x4d01e5de6b847fe5!2sLekki%20Phase%201%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
            className="w-full h-full"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute top-4 left-4 bg-dark-900/90 backdrop-blur text-white text-xs font-semibold px-3 py-2 rounded-full flex items-center gap-2 shadow-card border border-dark-600">
            <img src="/logo.jpeg" alt="" className="w-5 h-5 rounded-full object-cover" />
            Danny Vibes — Lekki Phase 1, Lagos
          </div>
        </div>
      </section>
    </div>
  )
}
