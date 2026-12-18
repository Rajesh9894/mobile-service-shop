import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { business } from '../data/site'

export default function CartDrawer() {
  const { items, count, total, isOpen, close, remove, updateQuantity, clear } = useCart()

  const checkout = () => {
    const lines = items.map((item) => `• ${item.name} x${item.quantity} - ₹${item.price * item.quantity}`)
    const message = `Hi Selva Mobile! I'd like to order:\n\n${lines.join('\n')}\n\nTotal: ₹${total.toLocaleString('en-IN')}`
    window.open(`${business.phoneHref}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {isOpen && <button className="drawer-backdrop" onClick={close} aria-label="Close cart" />}
      <aside className={`cart-drawer ${isOpen ? 'is-open' : ''}`} aria-label="Shopping cart" aria-hidden={!isOpen}>
        <div className="cart-drawer__head">
          <div>
            <span className="eyebrow">Your selection</span>
            <h2>Cart <span>({count})</span></h2>
          </div>
          <button className="icon-btn" onClick={close} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={42} />
            <h3>Your cart is empty</h3>
            <p>Browse our accessories and find something you love.</p>
            <Link to="/products" className="btn btn--primary" onClick={close}>
              Explore products
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item__icon"><ShoppingBag size={18} /></div>
                  <div className="cart-item__info">
                    <h4>{item.name}</h4>
                    <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                    <div className="qty-control">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button className="cart-item__remove" onClick={() => remove(item.id)} aria-label={`Remove ${item.name}`}>
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-drawer__foot">
              <div className="cart-total">
                <span>Total</span>
                <strong>₹{total.toLocaleString('en-IN')}</strong>
              </div>
              <p className="cart-note">Prices are indicative. Confirm availability on WhatsApp.</p>
              <button className="btn btn--primary btn--full" onClick={checkout}>
                Order on WhatsApp
              </button>
              <button className="btn btn--ghost btn--full" onClick={clear}>
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
