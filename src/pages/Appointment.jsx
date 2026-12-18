import { useMemo, useState } from 'react'
import { CheckCircle2, Clock3, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { business } from '../data/site'
import { appointmentServices, deviceTypes, timeSlots } from '../data/services'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useToast } from '../context/ToastContext'

const emptyForm = {
  serviceType: '',
  name: '',
  phone: '',
  email: '',
  preferredDate: '',
  preferredTime: '',
  deviceType: '',
  deviceModel: '',
  issueDescription: '',
}

function validate(values) {
  const errors = {}
  if (!values.serviceType) errors.serviceType = 'Choose a service.'
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!/^[0-9]{10}$/.test(values.phone.trim())) errors.phone = 'Enter a valid 10-digit phone number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.preferredDate) {
    errors.preferredDate = 'Choose a date.'
  } else {
    const selected = new Date(`${values.preferredDate}T00:00:00`)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (selected < today) errors.preferredDate = 'Pick today or a later date.'
    else if (selected.getDay() === 0) errors.preferredDate = 'We are closed on Sundays.'
  }
  if (!values.preferredTime) errors.preferredTime = 'Choose a time slot.'
  if (!values.deviceType) errors.deviceType = 'Choose a device type.'
  if (!values.issueDescription.trim()) errors.issueDescription = 'Tell us what’s wrong with your device.'
  return errors
}

export default function Appointment() {
  useDocumentTitle('Book Appointment')
  const { show } = useToast()
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  const today = useMemo(() => {
    const date = new Date()
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
    return date.toISOString().split('T')[0]
  }, [])

  const update = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setServerError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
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
          subject: `New appointment request - ${values.name}`,
          ...values,
        }),
      })
      const result = await response.json()
      if (!result.success) throw new Error(result.message || 'Submission failed')
      setConfirmation({ ...values })
      show('Appointment request sent successfully!')
    } catch {
      setServerError('We couldn’t send your request. Please try again or call us directly.')
      show('Something went wrong. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const contactDetails = [
    { icon: Phone, label: 'Phone support', lines: [business.phone, business.hours], href: business.phoneHref, linkText: business.phone },
    { icon: Mail, label: 'Email support', lines: ['Email us for any queries', business.email], href: `mailto:${business.email}`, linkText: business.email },
    { icon: Clock3, label: 'Business hours', lines: ['Monday - Saturday: 10:00 AM - 6:00 PM', 'Sunday: Closed'] },
    { icon: MapPin, label: 'Our location', lines: [business.address], href: business.mapLink, linkText: business.address },
  ]

  return (
    <>
      <PageHeader
        title="Book an Appointment"
        subtitle="Tell us what your device needs and we’ll confirm your slot within 24 hours."
        image="/eduford_img/banner.jpg"
      />

      <section className="section">
        <div className="container">
          <div className="form-layout">
            <aside className="form-aside">
              <span className="eyebrow">We’re here to help</span>
              <h2>Let’s get it fixed.</h2>
              <p>Booking ahead means a dedicated technician and a much shorter wait when you arrive.</p>
              <div className="form-aside__list">
                {contactDetails.map((detail) => (
                  <div className="info-item" key={detail.label}>
                    <span className="info-item__icon"><detail.icon size={20} /></span>
                    <div>
                      <h3>{detail.label}</h3>
                      {detail.lines.map((line) => (
                        <p key={line}>
                          {detail.href && line === detail.linkText ? (
                            <a href={detail.href} target="_blank" rel="noreferrer">{line}</a>
                          ) : (
                            line
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <div className="form-panel">
              {confirmation ? (
                <div className="success-panel">
                  <CheckCircle2 size={54} />
                  <h2>You’re booked in!</h2>
                  <p>Thanks {confirmation.name}. We’ve received your request and will confirm within 24 hours.</p>
                  <div className="success-summary">
                    <div><span>Service</span><strong>{appointmentServices.find((item) => item.value === confirmation.serviceType)?.label}</strong></div>
                    <div><span>Date</span><strong>{confirmation.preferredDate}</strong></div>
                    <div><span>Time</span><strong>{confirmation.preferredTime}</strong></div>
                    <div><span>Device</span><strong>{confirmation.deviceType}</strong></div>
                  </div>
                  <button className="btn btn--primary" onClick={() => { setConfirmation(null); setValues(emptyForm) }}>
                    Book another appointment
                  </button>
                </div>
              ) : (
                <form className="appointment-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-panel__head">
                    <span className="eyebrow">Appointment form</span>
                    <h2>Schedule your service</h2>
                    <p>All fields marked * are required.</p>
                  </div>

                  <div className="field">
                    <label htmlFor="serviceType">Service type *</label>
                    <select id="serviceType" name="serviceType" value={values.serviceType} onChange={update} className={errors.serviceType ? 'has-error' : ''}>
                      <option value="">Select a service</option>
                      {appointmentServices.map((service) => (
                        <option key={service.value} value={service.value}>{service.label}</option>
                      ))}
                    </select>
                    {errors.serviceType && <span className="field-error">{errors.serviceType}</span>}
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="name">Full name *</label>
                      <input id="name" name="name" value={values.name} onChange={update} placeholder="Your name" className={errors.name ? 'has-error' : ''} />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="phone">Phone number *</label>
                      <input id="phone" name="phone" type="tel" inputMode="numeric" value={values.phone} onChange={update} placeholder="10-digit number" className={errors.phone ? 'has-error' : ''} />
                      {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="email">Email address *</label>
                    <input id="email" name="email" type="email" value={values.email} onChange={update} placeholder="you@example.com" className={errors.email ? 'has-error' : ''} />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="preferredDate">Preferred date *</label>
                      <input id="preferredDate" name="preferredDate" type="date" min={today} value={values.preferredDate} onChange={update} className={errors.preferredDate ? 'has-error' : ''} />
                      {errors.preferredDate && <span className="field-error">{errors.preferredDate}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="preferredTime">Preferred time *</label>
                      <select id="preferredTime" name="preferredTime" value={values.preferredTime} onChange={update} className={errors.preferredTime ? 'has-error' : ''}>
                        <option value="">Select a slot</option>
                        {timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                      </select>
                      {errors.preferredTime && <span className="field-error">{errors.preferredTime}</span>}
                    </div>
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="deviceType">Device type *</label>
                      <select id="deviceType" name="deviceType" value={values.deviceType} onChange={update} className={errors.deviceType ? 'has-error' : ''}>
                        <option value="">Select device</option>
                        {deviceTypes.map((device) => <option key={device} value={device}>{device}</option>)}
                      </select>
                      {errors.deviceType && <span className="field-error">{errors.deviceType}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="deviceModel">Device model</label>
                      <input id="deviceModel" name="deviceModel" value={values.deviceModel} onChange={update} placeholder="e.g. iPhone 12" />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="issueDescription">Describe the issue *</label>
                    <textarea id="issueDescription" name="issueDescription" rows="4" value={values.issueDescription} onChange={update} placeholder="What’s happening with your device?" className={errors.issueDescription ? 'has-error' : ''} />
                    {errors.issueDescription && <span className="field-error">{errors.issueDescription}</span>}
                  </div>

                  {serverError && <p className="server-error">{serverError}</p>}

                  <button type="submit" className="btn btn--primary btn--lg btn--full" disabled={submitting}>
                    {submitting ? <><Loader2 size={18} className="spin" /> Sending...</> : <><Send size={17} /> Book appointment</>}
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
