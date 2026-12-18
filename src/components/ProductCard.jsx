import { ShoppingCart, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

const categoryMeta = {
  Cases: { icon: '📱', tint: '#ffe4e6' },
  Accessories: { icon: '🔌', tint: '#e0f2fe' },
  Wearables: { icon: '⌚', tint: '#ede9fe' },
  Audio: { icon: '🎧', tint: '#fef3c7' },
  Power: { icon: '⚡', tint: '#dcfce7' },
  Custom: { icon: '✨', tint: '#fae8ff' },
}

export default function ProductCard({ product }) {
  const { add } = useCart()
  const { show } = useToast()
  const meta = categoryMeta[product.category] || { icon: '📦', tint: '#f1f5f9' }

  const handleAdd = () => {
    add(product)
    show(`${product.name} added to cart`)
  }

  return (
    <article className="product-card">
      <div className="product-card__media" style={{ background: `linear-gradient(180deg, ${meta.tint}, #ffffff)` }}>
        <span className="product-card__icon" aria-hidden="true">{meta.icon}</span>
        {product.tag && <span className="product-card__tag">{product.tag}</span>}
      </div>
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="product-card__rating" aria-label={`${product.rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} size={14} fill={index < Math.round(product.rating) ? 'currentColor' : 'none'} />
          ))}
          <span>{product.rating.toFixed(1)}</span>
        </div>
        <div className="product-card__footer">
          <strong>₹{product.price.toLocaleString('en-IN')}</strong>
          <button onClick={handleAdd} className="add-btn" aria-label={`Add ${product.name} to cart`}>
            <ShoppingCart size={17} /> Add
          </button>
        </div>
      </div>
    </article>
  )
}
