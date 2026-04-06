export const menuItems = [
  // Shawarma Wraps
  {
    id: 1, category: 'Shawarma Wraps',
    name: 'Chicken Shawarma',
    desc: 'Tender marinated chicken, garlic sauce, pickles, and fresh veggies wrapped in soft flatbread.',
    price: 1500, tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=75',
  },
  {
    id: 2, category: 'Shawarma Wraps',
    name: 'Beef Shawarma',
    desc: 'Slow-roasted seasoned beef with tahini, tomatoes, and crispy onions in warm bread.',
    price: 1800, tag: 'Fan Favourite',
    image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600&q=75',
  },
  {
    id: 3, category: 'Shawarma Wraps',
    name: 'Mixed Shawarma',
    desc: 'The best of both worlds — chicken and beef combo with double garlic sauce and all toppings.',
    price: 2000, tag: 'Special',
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=75',
  },
  {
    id: 4, category: 'Shawarma Wraps',
    name: 'Spicy Hot Shawarma',
    desc: 'Fire-level spiced chicken or beef with jalapeños, chili sauce, and hot pepper mayo.',
    price: 1700, tag: '🔥 Hot',
    image: 'https://images.unsplash.com/photo-1604467794349-0b74285de7e7?w=600&q=75',
  },
  {
    id: 5, category: 'Shawarma Wraps',
    name: 'Veggie Shawarma',
    desc: 'Grilled peppers, mushrooms, halloumi, hummus, and fresh salad in toasted flatbread.',
    price: 1400, tag: 'Veggie',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=75',
  },
  {
    id: 6, category: 'Shawarma Wraps',
    name: 'Danny Special Wrap',
    desc: 'Our signature wrap — secret-spiced chicken, crispy fries inside, garlic mayo, and extra cheese.',
    price: 2200, tag: '⭐ Signature',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=75',
  },
  // Platters
  {
    id: 7, category: 'Platters',
    name: 'Shawarma Platter',
    desc: 'Generous plate of shawarma meat, rice, salad, hummus, pita bread, and garlic dip.',
    price: 3500, tag: 'Full Meal',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=75',
  },
  {
    id: 8, category: 'Platters',
    name: 'Family Feast Platter',
    desc: 'Feeds 4 — massive shawarma platter with chicken, beef, 4 wraps, fries, salads, and dips.',
    price: 8500, tag: 'Family Size',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=75',
  },
  // Combos
  {
    id: 9, category: 'Combos',
    name: 'Shawarma + Fries Combo',
    desc: 'Your choice of shawarma wrap plus a generous portion of crispy seasoned fries.',
    price: 2500, tag: 'Value Deal',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&q=75',
  },
  {
    id: 10, category: 'Combos',
    name: 'Wrap + Drink Combo',
    desc: 'Any shawarma wrap paired with your choice of cold drink. Perfect quick lunch.',
    price: 2000, tag: 'Quick Meal',
    image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600&q=75',
  },
  // Sides & Drinks
  {
    id: 11, category: 'Sides & Drinks',
    name: 'Seasoned Fries',
    desc: 'Golden crispy fries tossed in Danny\'s secret spice blend. Addictively good.',
    price: 800, tag: null,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=75',
  },
  {
    id: 12, category: 'Sides & Drinks',
    name: 'Cold Drinks',
    desc: 'Chilled soft drinks, water, or fresh-squeezed juice to cool down your spicy shawarma.',
    price: 400, tag: null,
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=75',
  },
]

export const categories = ['All', ...new Set(menuItems.map(i => i.category))]

export const featured = menuItems.filter(i => [1,2,6,7,9,12].includes(i.id))

export const reviews = [
  {
    id: 1, name: 'Chioma A.', location: 'Lagos Island',
    rating: 5, avatar: 'https://i.pravatar.cc/80?img=47',
    text: 'Danny Vibes is on another level! The garlic sauce on that chicken wrap is life-changing. I order every single Friday and have never been disappointed.',
  },
  {
    id: 2, name: 'Emeka O.', location: 'Lekki',
    rating: 5, avatar: 'https://i.pravatar.cc/80?img=15',
    text: 'Honestly the best shawarma I\'ve had in this city, no cap. The meat is always fresh, portions are generous, and delivery is fast. Danny is the real MVP!',
  },
  {
    id: 3, name: 'Titi B.', location: 'Victoria Island',
    rating: 5, avatar: 'https://i.pravatar.cc/80?img=5',
    text: 'The Danny Special Wrap is INSANE. Fries inside the wrap?! Genius. My whole office has switched to Danny Vibes for lunch. Don\'t sleep on this spot!',
  },
]
