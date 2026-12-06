import { BUSINESS, waLink } from '../data'
import { WhatsApp } from './Icons'
export default function FloatingWhatsApp() {
  return (
    <a href={waLink(BUSINESS.defaultMessage)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,.6)] transition duration-200 hover:scale-110 sm:bottom-6 sm:right-6">
      <WhatsApp className="h-8 w-8" />
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-bold opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">Chat with us</span>
    </a>)
}
