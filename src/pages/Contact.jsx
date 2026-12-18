import { useState } from 'react'
import { CheckCircle2, Clock3, Headphones, Loader2, Mail, MapPin, Phone, Send, Wrench } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { business } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useToast } from '../context/ToastContext'

const emptyForm = { name: '', number: '', email: '', message: '' }

const supportCards = [
  { icon: Headphones, title: 'Round-the-clock support', text: 'Reach us on WhatsApp or phone whenever you need a hand.' },
  { icon: Wrench, title: 'Repairs that last', text: 'Quality parts, careful testing and a 90-day repair warranty.' },
]

export default function Contact() {
  useDocumentTitle('Contact Us')
  const { show } = useToast()
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [sent, setSent] = useState(false)

  const update = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setServerError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = {}
    if (!values.name.trim()) found.name = 'Please enter your name.'
    if (!/^[0-9]{10}$/.test(values.number.trim())) found.number = 'Enter a valid 10-digit number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) found.email = 'Enter a valid email address.'
    if (!values.message.trim()) found.message = 'Please write a short message.'
    setErrors(found)
    if (Object.keys(found).length) {
      show('Please check the highlighted fields.', 'error')
      return
    }

    setSubmitting(true)
    setServerError('')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || business.formAccessKey,
          subject: `New message from ${values.name}`,
          ...values,
        }),
      })
      const result = await response.json()
      if (!result.success) throw new Error(result.message || 'Submission failed')
      setSent(true)
      show('Message sent! We’ll get back to you shortly.')
    } catch {
      setServerError('We couldn’t send your message. Please try again or call us directly.')
      show('Something went wrong. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const contactItems = [
    {
      icon: Phone,
      label: 'Give us a call',
      lines: [business.phone, business.hours],
      href: business.phoneHref,
      action: 'Chat on WhatsApp',
    },
    {
      icon: Mail,
      label: 'Drop us an email',
      lines: [business.email, 'We usually reply within a few hours.'],
      href: `mailto:${business.email}`,
      action: 'Send an email',
    },
    {
      icon: MapPin,
      label: 'Visit the shop',
      lines: [business.address],
      href: business.mapLink,
      action: 'Open in maps',
    },
    {
      icon: Clock3,
      label: 'Opening hours',
      lines: ['Monday - Saturday: 10:00 AM - 6:00 PM', 'Sunday: Closed'],
    },
  ]

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Questions, quotes or just want to say hello? We’d love to hear from you."
        image="/eduford_img/banner.jpg"
      />

      <section className="section section--compact">
        <div className="container">
          <div className="grid grid--2 support-grid">
            {supportCards.map((card, index) => (
              <Reveal className="support-card" key={card.title} delay={index * 100}>
                <span className="support-card__icon"><card.icon size={26} /></span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="map-section">
        <iframe
          src={business.mapEmbed}
          title="Selva Mobile location on Google Maps"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Get in touch" title="We’re easy to reach" subtitle="Pick whichever works best for you." />
          <div className="contact-layout">
            <div className="contact-info">
              {contactItems.map((item) => (
                <div className="contact-info__item" key={item.label}>
                  <span className="contact-info__icon"><item.icon size={20} /></span>
                  <div>
                    <h3>{item.label}</h3>
                    {item.lines.map((line) => <p key={line}>{line}</p>)}
                    {item.href && (
                      <a href={item.href} target="_blank" rel="noreferrer">{item.action} →</a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="form-panel">
              {sent ? (
                <div className="success-panel">
                  <CheckCircle2 size={54} />
                  <h2>Message sent!</h2>
                  <p>Thanks for reaching out. We’ll get back to you as soon as we can.</p>
                  <button className="btn btn--primary" onClick={() => { setSent(false); setValues(emptyForm) }}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="appointment-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-panel__head">
                    <span className="eyebrow">Contact form</span>
                    <h2>Send us a message</h2>
                    <p>Fill in the details and we’ll be in touch.</p>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="c-name">Your name *</label>
                      <input id="c-name" name="name" value={values.name} onChange={update} placeholder="Your name" className={errors.name ? 'has-error' : ''} />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="c-number">Phone number *</label>
                      <input id="c-number" name="number" type="tel" inputMode="numeric" value={values.number} onChange={update} placeholder="10-digit number" className={errors.number ? 'has-error' : ''} />
                      {errors.number && <span className="field-error">{errors.number}</span>}
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Email address *</label>
                    <input id="c-email" name="email" type="email" value={values.email} onChange={update} placeholder="you@example.com" className={errors.email ? 'has-error' : ''} />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="c-message">Your message *</label>
                    <textarea id="c-message" name="message" rows="5" value={values.message} onChange={update} placeholder="Tell us how we can help..." className={errors.message ? 'has-error' : ''} />
                    {errors.message && <span className="field-error">{errors.message}</span>}
                  </div>
                  {serverError && <p className="server-error">{serverError}</p>}
                  <button type="submit" className="btn btn--primary btn--lg btn--full" disabled={submitting}>
                    {submitting ? <><Loader2 size={18} className="spin" /> Sending...</> : <><Send size={17} /> Send message</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
