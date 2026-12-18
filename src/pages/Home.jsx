import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Laptop,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wrench,
  ChevronLeft,
  ChevronRight,
  Headphones,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import { stats } from '../data/site'
import { brands, testimonials } from '../data/services'
import { featuredProducts } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const values = [
  {
    icon: Sparkles,
    title: 'Our Vision',
    text: 'To be the go-to, single-stop shop for everything related to after-sales care of your devices.',
  },
  {
    icon: Wrench,
    title: 'Our Mission',
    text: 'Reimagine after-sales service by bringing expert technicians and customers together through technology.',
  },
  {
    icon: ShieldCheck,
    title: 'Our Values',
    text: 'Trust and transparency, every time. Expert care for every device that walks through our door.',
  },
]

const quickServices = [
  {
    icon: Smartphone,
    title: 'Mobile Repair',
    text: 'Screens, batteries, software and more — fixed right the first time.',
    image: '/assets/service-1.jpg',
  },
  {
    icon: Headphones,
    title: 'Mobile Sales',
    text: 'Latest smartphones and genuine accessories at competitive prices.',
    image: '/assets/service-2.jpg',
  },
  {
    icon: Laptop,
    title: 'Laptop Service',
    text: 'Hardware upgrades, display fixes and software support you can trust.',
    image: '/assets/service-3.jpg',
  },
]

const reasons = [
  { icon: BadgeCheck, title: 'Expert technicians', text: 'Hands-on experience with all major brands and models.' },
  { icon: Clock3, title: 'Quick turnaround', text: 'Most common repairs completed while you wait.' },
  { icon: ShieldCheck, title: '90-day warranty', text: 'Peace of mind on every repair we complete.' },
  { icon: Sparkles, title: 'Honest pricing', text: 'Clear estimates before any work begins. No surprises.' },
]

export default function Home() {
  useDocumentTitle('')
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const next = () => setActiveTestimonial((value) => (value + 1) % testimonials.length)
  const prev = () => setActiveTestimonial((value) => (value - 1 + testimonials.length) % testimonials.length)

  return (
    <>
      <section className="hero" style={{ backgroundImage: "linear-gradient(115deg, rgba(7,13,30,.94) 0%, rgba(7,13,30,.78) 45%, rgba(225,29,72,.55) 100%), url('/eduford_img/banner.jpg')" }}>
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__eyebrow"><span className="pulse-dot" /> Now offering laptop service</span>
            <h1>
              Your devices, <span>back to their best.</span>
            </h1>
            <p>
              From cracked screens to battery trouble, our expert technicians bring your phones and laptops
              back to life — quickly, honestly, and with a warranty you can count on.
            </p>
            <div className="hero__actions">
              <Link to="/appointment" className="btn btn--primary btn--lg">
                Book an appointment <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="btn btn--outline btn--lg">
                Explore services
              </Link>
            </div>
            <div className="hero__trust">
              <span><BadgeCheck size={17} /> 5+ years experience</span>
              <span><ShieldCheck size={17} /> 90-day warranty</span>
              <span><MapPin size={17} /> Kutteripattu</span>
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
          <SectionHeading
            eyebrow="Who we are"
            title="Service built on trust"
            subtitle="A dedicated team of specialists keeping you connected, one repair at a time."
          />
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
          <SectionHeading
            eyebrow="What we do"
            title="Everything your device needs"
            subtitle="Repairs, sales and upgrades — all under one roof."
          />
          <div className="grid grid--3">
            {quickServices.map((service, index) => (
              <Reveal className="quick-service" key={service.title} delay={index * 100}>
                <div className="quick-service__media">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="quick-service__icon"><service.icon size={22} /></span>
                </div>
                <div className="quick-service__body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <Link to="/services" className="text-link">
                    Learn more <ArrowRight size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading
            eyebrow="Visit us"
            title="Our shop"
            subtitle="Drop in for a free estimate — we’ll tell you exactly what your device needs."
          />
          <div className="grid grid--3 gallery-grid">
            <Reveal className="gallery-card">
              <img src="/eduford_img/Shop1.jpg" alt="Inside Selva Mobile shop" loading="lazy" />
              <div className="gallery-card__overlay"><h3>Quick service & all accessories in one place</h3></div>
            </Reveal>
            <Reveal className="gallery-card" delay={100}>
              <img src="/eduford_img/shop2.jpg" alt="Technician at work" loading="lazy" />
              <div className="gallery-card__overlay"><h3>Expert support, friendly service, fair prices</h3></div>
            </Reveal>
            <Reveal className="gallery-card" delay={200}>
              <img src="/eduford_img/shop4.jpg" alt="Selva Mobile storefront" loading="lazy" />
              <div className="gallery-card__overlay">
                <h3>No. 03 Rettanai Road, Kutteripattu, Tamil Nadu</h3>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              align="left"
              eyebrow="Popular picks"
              title="Featured products"
              subtitle="Genuine accessories, hand-picked for quality and value."
            />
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
                <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} />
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
              <button
                key={item.name}
                className={index === activeTestimonial ? 'is-active' : ''}
                onClick={() => setActiveTestimonial(index)}
                aria-label={`Show testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="brands-section">
        <div className="container">
          <p className="brands-section__title">Brands we service</p>
          <div className="brand-track">
            {[...brands, ...brands].map((brand, index) => (
              <div className="brand-item" key={`${brand.name}-${index}`}>
                <img src={brand.image} alt={brand.name} loading="lazy" />
                <span>{brand.name}</span>
              </div>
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
