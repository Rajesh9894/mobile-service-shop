import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Headphones,
  Laptop,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wrench,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import { stats, business } from '../data/site'
import { brands, testimonials } from '../data/services'
import { featuredProducts } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const values = [
  { icon: Sparkles, title: 'Our Vision', text: 'To be the go-to, single-stop shop for everything related to after-sales care of your devices.' },
  { icon: Wrench, title: 'Our Mission', text: 'Reimagine after-sales service by bringing expert technicians and customers together with honest, transparent care.' },
  { icon: ShieldCheck, title: 'Our Values', text: 'Trust and transparency, every time. Expert care for every device that walks through our door.' },
]

const quickServices = [
  { icon: Smartphone, title: 'Mobile Repair', text: 'Screens, batteries, software and more — fixed right the first time.' },
  { icon: Laptop, title: 'Laptop Service', text: 'Hardware upgrades, display fixes and software support you can trust.' },
  { icon: Headphones, title: 'Accessories & Sales', text: 'Genuine accessories and quality devices at honest prices.' },
]

const reasons = [
  { icon: BadgeCheck, title: 'Expert technicians', text: 'Hands-on experience with all major brands and models.' },
  { icon: Clock3, title: 'Quick turnaround', text: 'Most common repairs completed while you wait.' },
  { icon: ShieldCheck, title: '90-day warranty', text: 'Peace of mind on every repair we complete.' },
  { icon: Sparkles, title: 'Honest pricing', text: 'Clear estimates before any work begins. No surprises.' },
]

const visitCards = [
  { icon: MapPin, title: 'Visit the shop', text: business.address, action: { label: 'Open in maps', href: business.mapLink } },
  { icon: Clock3, title: 'Working hours', text: 'Mon - Sat, 10:00 AM - 6:00 PM. Sunday closed.' },
  { icon: PhoneCall, title: 'Call or WhatsApp', text: business.phone, action: { label: 'Chat on WhatsApp', href: business.phoneHref } },
]

export default function Home() {
  useDocumentTitle('')
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const next = () => setActiveTestimonial((value) => (value + 1) % testimonials.length)
  const prev = () => setActiveTestimonial((value) => (value - 1 + testimonials.length) % testimonials.length)

  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__blob hero__blob--a" />
          <span className="hero__blob hero__blob--b" />
          <span className="hero__grid" />
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__eyebrow"><span className="pulse-dot" /> Trusted mobile & laptop service in Kutteripattu</span>
            <h1>
              Fast, honest repairs.<span>Devices you can rely on.</span>
            </h1>
            <p>
              Cracked screen, weak battery, or a laptop that won’t cooperate? Selva Mobile brings your devices
              back to life with skilled technicians, clear pricing, and a 90-day repair warranty.
            </p>
            <div className="hero__actions">
              <Link to="/appointment" className="btn btn--primary btn--lg">Book an appointment <ArrowRight size={18} /></Link>
              <a href={business.phoneHref} target="_blank" rel="noreferrer" className="btn btn--outline btn--lg"><MessageCircle size={18} /> WhatsApp us</a>
            </div>
            <div className="hero__trust">
              <span><BadgeCheck size={17} /> 5+ years experience</span>
              <span><ShieldCheck size={17} /> 90-day warranty</span>
              <span><MapPin size={17} /> Kutteripattu</span>
            </div>
          </div>

          <div className="hero__panel">
            <div className="hero-card">
              <div className="hero-card__top">
                <span className="hero-card__icon"><Smartphone size={28} /></span>
                <div>
                  <strong>Walk in or book ahead</strong>
                  <p>Free estimate before repair</p>
                </div>
              </div>
              <ul className="hero-card__list">
                <li><BadgeCheck size={16} /> Screen & display replacement</li>
                <li><BadgeCheck size={16} /> Battery & charging issues</li>
                <li><BadgeCheck size={16} /> Laptop service & upgrades</li>
                <li><BadgeCheck size={16} /> Data backup & recovery</li>
              </ul>
              <a href={business.phoneHref} target="_blank" rel="noreferrer" className="hero-card__phone">
                <PhoneCall size={18} />
                <span>
                  <small>Call / WhatsApp</small>
                  <strong>{business.phone}</strong>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero__stats">
          <div className="container hero__stats-inner">
            {stats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="Who we are" title="Service built on trust" subtitle="A dedicated team of specialists keeping you connected, one repair at a time." />
          <div className="grid grid--3">
            {values.map((item, index) => (
              <Reveal className="value-card" key={item.title} delay={index * 100}>
                <span className="value-card__icon"><item.icon size={26} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What we do" title="Everything your device needs" subtitle="Repairs, sales and upgrades — all under one roof." />
          <div className="grid grid--3">
            {quickServices.map((service, index) => (
              <Reveal className="quick-service quick-service--simple" key={service.title} delay={index * 100}>
                <span className="quick-service__icon-badge"><service.icon size={28} /></span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link to="/services" className="text-link">Learn more <ArrowRight size={16} /></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="Visit us" title="Easy to reach, ready to help" subtitle="Drop in for a free estimate or message us before you visit." />
          <div className="grid grid--3">
            {visitCards.map((card, index) => (
              <Reveal className="visit-card" key={card.title} delay={index * 90}>
                <span className="visit-card__icon"><card.icon size={24} /></span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                {card.action && <a href={card.action.href} target="_blank" rel="noreferrer" className="text-link">{card.action.label} <ArrowRight size={16} /></a>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading align="left" eyebrow="Popular picks" title="Featured products" subtitle="Genuine accessories, hand-picked for quality and value." />
            <Link to="/products" className="btn btn--ghost">View all products <ArrowRight size={17} /></Link>
          </div>
          <div className="grid grid--4">
            {featuredProducts.map((product, index) => (
              <Reveal key={product.id} delay={index * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="Why choose us" title="The details make the difference" />
          <div className="grid grid--4 reasons-grid">
            {reasons.map((reason, index) => (
              <Reveal className="reason-card" key={reason.title} delay={index * 80}>
                <span className="reason-card__icon"><reason.icon size={24} /></span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="container">
          <SectionHeading eyebrow="Testimonials" title="What our customers say" subtitle="Real stories from people we’ve helped." />
          <div className="testimonial-slider">
            <button className="slider-arrow" onClick={prev} aria-label="Previous testimonial"><ChevronLeft size={22} /></button>
            <div className="testimonial-card">
              <div className="testimonial-card__stars">
                {Array.from({ length: testimonials[activeTestimonial].rating }, (_, index) => (
                  <Star key={index} size={18} fill="currentColor" />
                ))}
              </div>
              <p>"{testimonials[activeTestimonial].quote}"</p>
              <div className="testimonial-card__author">
                <span className="testimonial-avatar">{testimonials[activeTestimonial].initials}</span>
                <div>
                  <h4>{testimonials[activeTestimonial].name}</h4>
                  <span>Verified customer</span>
                </div>
              </div>
            </div>
            <button className="slider-arrow" onClick={next} aria-label="Next testimonial"><ChevronRight size={22} /></button>
          </div>
          <div className="slider-dots">
            {testimonials.map((item, index) => (
              <button key={item.name} className={index === activeTestimonial ? 'is-active' : ''} onClick={() => setActiveTestimonial(index)} aria-label={`Show testimonial ${index + 1}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="brands-section">
        <div className="container">
          <p className="brands-section__title">Brands we service</p>
          <div className="brand-track">
            {[...brands, ...brands].map((brand, index) => (
              <div className="brand-pill" key={`${brand}-${index}`}>{brand}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <span className="eyebrow eyebrow--light">Ready when you are</span>
            <h2>Let’s get your device working again.</h2>
            <p>Book a slot or just give us a call — we’re happy to help.</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/appointment" className="btn btn--light btn--lg">Book appointment <ArrowRight size={18} /></Link>
            <Link to="/contact" className="btn btn--outline-light btn--lg">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
