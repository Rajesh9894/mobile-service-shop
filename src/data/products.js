export const products = [
  { id: 1, name: 'Realme C35 Back Case', price: 150, category: 'Cases', rating: 4.5, tag: 'Bestseller' },
  { id: 2, name: 'Vivo Y20 5G Case', price: 150, category: 'Cases', rating: 4.5 },
  { id: 3, name: 'Spiral Cable Protector', price: 349, category: 'Accessories', rating: 4.5 },
  { id: 4, name: 'Taniaza R-20 Cable Organizer', price: 299, category: 'Accessories', rating: 4.5 },
  { id: 5, name: 'Keychain Light', price: 499, category: 'Accessories', rating: 4.0 },
  { id: 6, name: 'Smart Watch', price: 1999, category: 'Wearables', rating: 4.5, tag: 'New' },
  { id: 7, name: 'USB Adapter', price: 100, category: 'Accessories', rating: 4.5 },
  { id: 8, name: 'Mobile Stand', price: 854, category: 'Accessories', rating: 4.0 },
  { id: 9, name: 'boAt Earbuds', price: 599, category: 'Audio', rating: 4.5, tag: 'Bestseller' },
  { id: 10, name: 'Tempered Glass', price: 150, category: 'Cases', rating: 4.5 },
  { id: 11, name: 'Bluetooth Earphones', price: 599, category: 'Audio', rating: 4.5 },
  { id: 12, name: 'Mobile Charger', price: 250, category: 'Power', rating: 4.5 },
  { id: 13, name: 'Phone Holder 360°', price: 699, category: 'Accessories', rating: 4.5 },
  { id: 14, name: 'Mi Power Bank 10000mAh', price: 599, category: 'Power', rating: 4.5 },
  { id: 15, name: 'Personalized Photo Print Case', price: 150, category: 'Custom', rating: 4.5, tag: 'Custom' },
  { id: 16, name: 'Metal Pendrive', price: 499, category: 'Accessories', rating: 4.5 },
  { id: 17, name: 'Memory Card with Adapter', price: 350, category: 'Accessories', rating: 4.5 },
]

export const categories = ['All', ...new Set(products.map((product) => product.category))]

export const featuredProducts = products.filter((product) => product.tag)
