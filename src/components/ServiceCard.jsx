import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function ServiceCard({ title, description, image, to = '/appointment', linkLabel = 'Book this service', delay = 0 }) {
  return (
    <Reveal className="service-card" delay={delay}>
      <div className="service-card__image">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="service-card__body">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        {to && (
          <Link to={to} className="text-link">
            {linkLabel} <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </Reveal>
  )
}
