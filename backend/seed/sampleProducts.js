const sampleProducts = [
  {
    name: 'Air Stride Velocity',
    brand: 'Nike',
    category: 'Running',
    price: 139.99,
    description:
      'Engineered with responsive foam cushioning and a breathable knit upper for daily road runs and tempo workouts.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11, 12],
    stock: 25,
    featured: true,
  },
  {
    name: 'Ultraboost Pulse',
    brand: 'Adidas',
    category: 'Running',
    price: 159.99,
    description:
      'High-energy return midsole paired with a sock-like Primeknit fit for effortless long-distance comfort.',
    image:
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    sizes: [6, 7, 8, 9, 10, 11],
    stock: 18,
    featured: true,
  },
  {
    name: 'Court Classic Low',
    brand: 'Nike',
    category: 'Sneakers',
    price: 109.99,
    description:
      'Timeless low-top leather silhouette with perforated toe box and durable rubber cupsole for everyday street style.',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    stock: 30,
    featured: true,
  },
  {
    name: 'RS-X Future Retro',
    brand: 'Puma',
    category: 'Sneakers',
    price: 114.99,
    description:
      'Bold chunky silhouette featuring layered mesh, suede overlays, and lightweight cushioned tooling.',
    image:
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11],
    stock: 15,
    featured: true,
  },
  {
    name: '574 Heritage Suede',
    brand: 'New Balance',
    category: 'Casual',
    price: 94.99,
    description:
      'Iconic lifestyle sneaker crafted with soft suede and mesh panels, offering all-day arch support.',
    image:
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    stock: 22,
    featured: false,
  },
  {
    name: 'Chuck 70 High Top',
    brand: 'Converse',
    category: 'Casual',
    price: 84.99,
    description:
      'Heavyweight organic canvas upper with vintage foxing tape and extra-cushioned OrthoLite insole.',
    image:
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=800&q=80',
    sizes: [6, 7, 8, 9, 10, 11],
    stock: 28,
    featured: false,
  },
  {
    name: 'Skyline Dunk Pro',
    brand: 'Nike',
    category: 'Basketball',
    price: 149.99,
    description:
      'High-traction herringbone outsole and padded ankle collar built for explosive court cuts and landings.',
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    sizes: [8, 9, 10, 11, 12],
    stock: 14,
    featured: true,
  },
  {
    name: 'Metcon Force Trainer',
    brand: 'Adidas',
    category: 'Training',
    price: 129.99,
    description:
      'Flat, stable heel platform with flexible forefoot grooves designed for weightlifting and HIIT sessions.',
    image:
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11, 12],
    stock: 19,
    featured: false,
  },
  {
    name: 'Old Skool Skate',
    brand: 'Vans',
    category: 'Casual',
    price: 74.99,
    description:
      'Classic side-stripe skate shoe with reinforced toe caps, padded collars, and signature waffle outsole.',
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80',
    sizes: [6, 7, 8, 9, 10, 11],
    stock: 35,
    featured: false,
  },
  {
    name: 'Velocity Nitro 3',
    brand: 'Puma',
    category: 'Running',
    price: 124.99,
    description:
      'Nitrogen-infused foam delivers lightweight responsiveness while PUMAGRIP rubber keeps you steady on wet pavement.',
    image:
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11],
    stock: 16,
    featured: true,
  },
];

module.exports = sampleProducts;
