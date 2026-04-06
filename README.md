# Danny Vibes Shawarma 🌯

Modern restaurant website built with **React + Vite + Tailwind CSS**.

## 🚀 Quick Start

```bash
# 1. Create .gitignore FIRST (before npm install)
echo "node_modules/\ndist/\n.env" > .gitignore

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Sticky nav with logo + mobile menu
│   ├── Footer.jsx           # Footer with order CTA bar
│   ├── MenuCard.jsx         # Reusable food card component
│   └── FloatingWhatsApp.jsx # WhatsApp floating button
├── pages/
│   ├── Home.jsx             # Hero, Featured, Why Us, Reviews, CTA
│   ├── Menu.jsx             # Full menu with category + search filter
│   ├── About.jsx            # Story, kitchen, stats, values
│   └── Contact.jsx          # Form, info, Google Maps
├── data/
│   └── index.js             # All menu items, reviews data
├── App.jsx                  # Router setup
└── index.css                # Tailwind + custom fire theme
```

## 🎨 Design
- **Theme**: Dark background + fire orange/red/yellow palette
- **Fonts**: Bebas Neue (display) + Fredoka One (headings) + Nunito (body)
- **Logo**: Your DannySV.jpeg logo embedded throughout the site

## 🔧 Customise
- Update WhatsApp number in all files: replace `2348012345678`
- Update phone/address in `Footer.jsx` and `Contact.jsx`
- Update menu prices in `src/data/index.js`
- Replace Unsplash images with real food photos
