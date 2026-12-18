import { MessageCircle } from 'lucide-react'
import { business } from '../data/site'

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={`${business.phoneHref}?text=${encodeURIComponent('Hi Selva Mobile, I need help with a repair/service.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
      <span>WhatsApp</span>
    </a>
  )
}
