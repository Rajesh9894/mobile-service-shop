import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  BatteryCharging,
  CalendarCheck,
  Clock3,
  DatabaseBackup,
  Droplets,
  Headphones,
  Layers,
  MonitorSmartphone,
  PenTool,
  PlugZap,
  ScanSearch,
  Smartphone,
  Sparkles,
  Tablet,
  ToggleRight,
  Truck,
  Wrench,
} from 'lucide-react' 
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'

import Reveal from '../components/Reveal'
import { customizationServices, popularRepairs, repairServices, salesServices } from '../data/services'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const iconMap = {
  Smartphone,
  BatteryCharging,
  ToggleRight,
  Droplets,
  DatabaseBackup,
  ScanSearch,
  PlugZap,
  MonitorSmartphone,
  Wrench,
  BadgeCheck,
  Headphones,
  Sparkles,
  PenTool,
  Layers,
  Tablet,
}

const bookingPerks = [
  { icon: CalendarCheck, title: 'Easy online booking', text: 'Pick a slot that works for you, any time of day.' },
  { icon: Clock3, title: 'Flexible time slots', text: 'Open 10 AM – 6 PM, Monday through Saturday.' },
  { icon: Truck, title: 'Priority service', text: 'Appointments get shorter waits and dedicated attention.' },
]

export default function Services() {
  useDocumentTitle('Services')

  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Professional repairs, honest advice and quality parts for every device."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Repairs"
            title="Our repair services"
            subtitle="From a cracked screen to water damage — we’ve seen it all and fixed it all."
          />
          <div className="grid grid--3">
            {repairServices.map((service, index) => {
              const Icon = iconMap[service.icon] || Wrench
              return (
                <Reveal className="repair-card" key={service.id} delay={(index % 3) * 80}>
                  <div className="repair-card__top">
                    <span className="repair-card__badge"><Icon size={24} /></span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Link to="/appointment" className="text-link">Book this service <span aria-hidden>→</span></Link>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="Sales" title="New, used & accessories" subtitle="Great devices at honest prices, checked by our technicians." />
          <div className="grid grid--3">
            {salesServices.map((service, index) => (
              <Reveal className="sales-card" key={service.title} delay={index * 80}>
                {(() => { const Icon = iconMap[service.icon] || Sparkles; return <span className="sales-card__icon"><Icon size={28} /></span> })()}
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/contact" className="text-link">Enquire about this <span aria-hidden>→</span></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Make it yours" title="Customization" subtitle="Personal touches that make your device unmistakably yours." />
          <div className="grid grid--2">
            {customizationServices.map((service, index) => (
              <Reveal className="sales-card sales-card--wide" key={service.title} delay={index * 100}>
                {(() => { const Icon = iconMap[service.icon] || Sparkles; return <span className="sales-card__icon"><Icon size={28} /></span> })()}
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link to="/contact" className="text-link">Ask about custom options <span aria-hidden>→</span></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="Most booked" title="Popular repairs" subtitle="The fixes our customers request most often." />
          <div className="popular-grid">
            {popularRepairs.map((repair, index) => (
              <Reveal className="popular-item" key={repair.title} delay={index * 70}>
                {(() => { const Icon = iconMap[repair.icon] || Wrench; return <span className="popular-item__icon"><Icon size={28} /></span> })()}
                <span>{repair.title}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Appointments" title="Book your slot, skip the wait" subtitle="Three simple reasons to book before you visit." />
          <div className="grid grid--3">
            {bookingPerks.map((perk, index) => (
              <Reveal className="perk-card" key={perk.title} delay={index * 90}>
                <span className="perk-card__icon"><perk.icon size={26} /></span>
                <h3>{perk.title}</h3>
                <p>{perk.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="center-cta">
            <Link to="/appointment" className="btn btn--primary btn--lg">Book an appointment <Sparkles size={17} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
