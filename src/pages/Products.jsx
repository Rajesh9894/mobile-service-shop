import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, ShieldCheck, SlidersHorizontal, X } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { categories, products } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const sorters = {
  featured: 'Featured',
  'price-low': 'Price: low to high',
  'price-high': 'Price: high to low',
  name: 'Name: A to Z',
}

export default function Products() {
  useDocumentTitle('Products')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const result = products.filter(
      (product) =>
        (category === 'All' || product.category === category) &&
        (!term || product.name.toLowerCase().includes(term) || product.category.toLowerCase().includes(term)),
    )
    return [...result].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return a.id - b.id
    })
  }, [query, category, sort])

  return (
    <>
      <PageHeader
        title="Products"
        subtitle="Genuine cases, chargers, audio gear and more — hand-picked for quality."
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="search-box">
              <Search size={19} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
              />
              {query && (
                <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16} /></button>
              )}
            </div>
            <div className="sort-box">
              <SlidersHorizontal size={18} />
              <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
                {Object.entries(sorters).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="category-chips" role="group" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                key={item}
                className={item === category ? 'chip is-active' : 'chip'}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="results-count">
            Showing <strong>{filtered.length}</strong> of {products.length} products
          </p>

          {filtered.length > 0 ? (
            <div className="grid grid--4 product-grid">
              {filtered.map((product, index) => (
                <Reveal key={product.id} delay={(index % 4) * 70}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={38} />
              <h3>No products found</h3>
              <p>Try a different search or category.</p>
              <button
                className="btn btn--primary"
                onClick={() => { setQuery(''); setCategory('All') }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="offer-card">
            <div className="offer-card__media">
              <div className="offer-visual">
                <ShieldCheck size={72} />
                <span>Genuine accessories</span>
              </div>
            </div>
            <div className="offer-card__body">
              <span className="eyebrow">Why buy from us</span>
              <h2>Quality you can feel. Prices you can trust.</h2>
              <p>
                Every accessory we sell is checked for quality and fit. Not sure what’s right for your device?
                We’ll help you pick the best option.
              </p>
              <ul>
                <li>Genuine, tested accessories</li>
                <li>Honest pricing with no hidden charges</li>
                <li>Friendly guidance for your model</li>
              </ul>
              <a className="btn btn--primary" href="https://wa.me/917200634255?text=Hi%20Selva%20Mobile%2C%20I%20need%20help%20choosing%20an%20accessory" target="_blank" rel="noreferrer">
                Ask on WhatsApp <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mini-cta">
        <div className="container mini-cta__inner">
          <div>
            <h2>Can’t find what you need?</h2>
            <p>We can source most accessories on request. Just ask us.</p>
          </div>
          <Link to="/contact" className="btn btn--primary">Ask us <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  )
}
