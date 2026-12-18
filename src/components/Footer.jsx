import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Heart, Mail, MapPin, Phone, Wrench } from 'lucide-react'
import { business, navLinks, socialLinks } from '../data/site'
import { useToast } from '../context/ToastContext'

export default function Footer() {
  const { show } = useToast()

  const handleSubscribe = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    show('Thanks for subscribing! You’re on the list.')
    form.reset()
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-brand__logo">
              <span className="brand__mark"><Wrench size={20} /></span>
              <span className="brand__text">
                <strong>Selva Mobile</strong>
                <small>Sales & Service</small>
              </span>
            </div>
            <p className="footer-brand__about">
              Trusted mobile and laptop repair shop in Kutteripattu. Quality service, genuine parts, and honest pricing.
            </p>
            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="footer-social-link">
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul className="footer-contact">
              <li>
                <span className="footer-contact__icon"><Phone size={16} /></span>
                <div>
                  <a href={`tel:${business.phone.replace(/\s+/g, '')}`}>{business.phone}</a>
                  <span>Call / WhatsApp</span>
                </div>
              </li>
              <li>
                <span className="footer-contact__icon"><Mail size={16} /></span>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li>
                <span className="footer-contact__icon"><MapPin size={16} /></span>
                <a href={business.mapLink} target="_blank" rel="noreferrer">{business.address}</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Opening Hours</h4>
            <div className="footer-hours">
              <div className="footer-hours__row">
                <Clock size={16} />
                <div>
                  <strong>Mon - Sat</strong>
                  <span>10:00 AM - 6:00 PM</span>
                </div>
              </div>
              <p className="footer-hours__note">Sunday closed</p>
            </div>
            <form className="newsletter" onSubmit={handleSubscribe}>
              <label htmlFor="footer-email" className="newsletter__label">Get service updates</label>
              <div className="newsletter__row">
                <input id="footer-email" type="email" name="email" placeholder="Email address" aria-label="Email address" required />
                <button type="submit" aria-label="Subscribe">
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {business.fullName}. All rights reserved.</p>
          <p className="footer-bottom__right">Made with <Heart size={14} fill="currentColor" /> in Kutteripattu</p>
        </div>
      </div>
    </footer>
  )
}
