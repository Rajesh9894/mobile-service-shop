import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, HeartHandshake, ShieldCheck, Sparkles, Wrench } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { stats } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const pillars = [
  { icon: Wrench, title: 'Real expertise', text: 'Over five years of hands-on experience across phones, tablets and laptops.' },
  { icon: HeartHandshake, title: 'Customer first', text: 'Clear communication, fair estimates and a 100% satisfaction focus.' },
  { icon: ShieldCheck, title: 'Quality parts', text: 'We use tested, compatible components and stand behind every repair.' },
]

const process = [
  { step: '01', title: 'Tell us the issue', text: 'Book online, call us or walk in — we listen first.' },
  { step: '02', title: 'Get a clear quote', text: 'We diagnose the problem and explain the cost before any work.' },
  { step: '03', title: 'We fix it', text: 'Our technicians repair, test and clean your device.' },
  { step: '04', title: 'Collect with confidence', text: 'Collect your device with a 90-day repair warranty.' },
]

export default function About() {
  useDocumentTitle('About Us')

  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="A small team with a big commitment: keeping you connected, honestly and affordably."
      />

      <section className="section">
        <div className="container">
          <div className="split-section">
            <Reveal className="split-section__media">
              <div className="about-image-panel">
                <div className="about-image-panel__icon"><Wrench size={44} /></div>
                <h3>Selva Mobile</h3>
                <p>Mobile & Laptop Service • Kutteripattu</p>
                <div className="about-image-panel__badge">
                  <BadgeCheck size={22} />
                  <div><strong>5+ years</strong><span>of trusted service</span></div>
                </div>
              </div>
            </Reveal>
            <Reveal className="split-section__content" delay={100}>
              <span className="eyebrow">Our story</span>
              <h2>We’re the team your device deserves.</h2>
              <p>
                Based in Kutteripattu, Selva Mobile Sales & Service has been helping people get more life out of
                their devices for over five years. From cracked screens and tired batteries to full laptop
                servicing, we handle it all with care.
              </p>
              <p>
                Our goal is simple: give you a fair price, a clear explanation and a repair that lasts. No jargon,
                no surprises — just dependable service from people who know their craft.
              </p>
              <Link to="/contact" className="btn btn--primary">Get in touch <ArrowRight size={17} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="stat-strip">
            {stats.map((stat) => (
              <Reveal className="stat-strip__item" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What we stand for" title="Built on trust & transparency" />
          <div className="grid grid--3">
            {pillars.map((pillar, index) => (
              <Reveal className="value-card" key={pillar.title} delay={index * 90}>
                <span className="value-card__icon"><pillar.icon size={26} /></span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="A simple, stress-free process" subtitle="Four steps between you and a working device." />
          <div className="process-grid">
            {process.map((item, index) => (
              <Reveal className="process-step" key={item.step} delay={index * 80}>
                <span className="process-step__number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <span className="eyebrow eyebrow--light"><Sparkles size={15} /> Let’s talk</span>
            <h2>Need a hand with your device?</h2>
            <p>We’re just a call or a message away.</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/appointment" className="btn btn--light btn--lg">Book a slot <ArrowRight size={18} /></Link>
            <Link to="/contact" className="btn btn--outline-light btn--lg">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
