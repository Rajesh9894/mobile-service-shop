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
        <div className="footer-cta">
          <div>
            <span className="eyebrow eyebrow--light">Need a quick repair?</span>
            <h2>Walk in or book a service slot today.</h2>
          </div>
          <div className="footer-cta__actions">
            <a className="btn btn--primary" href={business.phoneHref} target="_blank" rel="noreferrer">
              <Phone size={17} /> WhatsApp Us
            </a>
            <Link className="btn btn--outline-light" to="/appointment">Book Appointment</Link>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand__logo">
              <span className="brand__mark"><Wrench size={20} /></span>
              <span className="brand__text">
                <strong>Selva Mobile</strong>
                <small>Sales & Service</small>
              </span>
            </div>
            <p>
              Expert mobile and laptop repairs, genuine accessories, and honest service you can trust in Kutteripattu.
            </p>
            <div className="social-row">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <ul className="footer-contact">
              <li>
                <Phone size={17} />
                <div>
                  <a href={`tel:${business.phone.replace(/\s+/g, '')}`}>{business.phone}</a>
                  <span className="footer-contact__hint">Call or WhatsApp</span>
                </div>
              </li>
              <li>
                <Mail size={17} />
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li>
                <MapPin size={17} />
                <a href={business.mapLink} target="_blank" rel="noreferrer">
                  {business.address}
                </a>
              </li>
              <li>
                <Clock size={17} />
                <span>{business.hours}</span>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Service Updates</h3>
            <p className="footer-note">Get repair tips and offers. No spam.</p>
            <form className="newsletter" onSubmit={handleSubscribe}>
              <input type="email" name="email" placeholder="Your email address" aria-label="Email address" required />
              <button type="submit" aria-label="Subscribe">
                <ArrowRight size={18} />
              </button>
            </form>
            <p className="footer-note footer-note--small">By subscribing, you agree to receive occasional updates from us.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {business.fullName}. All rights reserved.</p>
          <p className="footer-bottom__meta">
            <span>Fast. Honest. Reliable.</span>
            <span className="footer-heart"><Heart size={14} fill="currentColor" /> Kutteripattu</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
