import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ title, subtitle, image = '/assets/back.jpg' }) {
  return (
    <section className="page-header" style={{ backgroundImage: `linear-gradient(120deg, rgba(8,15,35,.92), rgba(225,29,72,.72)), url(${image})` }}>
      <div className="container page-header__inner">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>{title}</span>
        </div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  )
}
