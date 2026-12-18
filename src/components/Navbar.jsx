import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Clock3, MapPin, Menu, Phone, ShoppingBag, Wrench, X } from 'lucide-react'
import { business, navLinks } from '../data/site'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { count, open: openCart } = useCart()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__left">
            <a href={`tel:${business.phone.replace(/\s+/g, '')}`}><Phone size={14} /> {business.phone}</a>
            <span><Clock3 size={14} /> {business.hours}</span>
          </div>
          <div className="topbar__right">
            <a href={business.mapLink} target="_blank" rel="noreferrer"><MapPin size={14} /> Kutteripattu, Tamil Nadu</a>
            <span>Free estimate • 90-day warranty</span>
          </div>
        </div>
      </div>
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Selva Mobile home">
          <span className="brand__mark"><Wrench size={20} /></span>
          <span className="brand__text">
            <strong>Selva Mobile</strong>
            <small>Sales & Service</small>
          </span>
        </Link>

        <nav className={`nav-menu ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          <button className="nav-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary nav-phone" href="https://wa.me/917200634255" target="_blank" rel="noreferrer">
            <Phone size={16} /> WhatsApp
          </a>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn cart-trigger" onClick={openCart} aria-label={`Open cart, ${count} items`}>
            <ShoppingBag size={20} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
          <button className="icon-btn menu-trigger" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>
      </div>
      {open && <button className="nav-backdrop" onClick={() => setOpen(false)} aria-label="Close menu" />}
    </header>
  )
}
