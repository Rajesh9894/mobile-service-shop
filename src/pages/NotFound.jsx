import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page Not Found')
  return (
    <section className="not-found">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>We couldn’t find that page.</h1>
        <p>The link might be broken, or the page may have moved. Let’s get you back on track.</p>
        <Link to="/" className="btn btn--primary btn--lg"><ArrowLeft size={18} /> Back to home</Link>
      </div>
    </section>
  )
}
