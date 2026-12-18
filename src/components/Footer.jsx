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
              Your one-stop shop for expert mobile and laptop repairs, genuine accessories and honest,
              friendly service since day one.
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
            <h3>Get In Touch</h3>
            <ul className="footer-contact">
              <li>
                <Phone size={17} />
                <a href={business.phoneHref} target="_blank" rel="noreferrer">
                  {business.phone}
                </a>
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
            <p className="footer-note">Tips, offers and repair updates. No spam, ever.</p>
            <form className="newsletter" onSubmit={handleSubscribe}>
              <input type="email" placeholder="Your email address" aria-label="Email address" required />
              <button type="submit" aria-label="Subscribe">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {business.fullName}. Made with <Heart size={14} fill="currentColor" /> in
            Kutteripattu.
          </p>
          <p>Fast. Honest. Reliable.</p>
        </div>
      </div>
    </footer>
  )
}
