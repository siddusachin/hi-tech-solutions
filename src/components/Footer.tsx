import { BUSINESS, NAV, SERVICES } from '../data'
import Logo from './Logo'
export default function Footer() {
  return (
    <footer className="bg-[#0C2A4A] pb-24 pt-14 text-white/75 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
        <div><Logo light /><p className="mt-4 text-sm">Home appliance repair, installation, maintenance, and sales in Sembium, Chennai.</p></div>
        <div><h3 className="mb-3 font-bold text-white">Quick Links</h3><ul className="space-y-2 text-sm">{NAV.map(n => <li key={n.href}><a className="hover:text-accent" href={n.href}>{n.label}</a></li>)}</ul></div>
        <div><h3 className="mb-3 font-bold text-white">Services</h3><ul className="space-y-2 text-sm">{SERVICES.map(s => <li key={s.id}><a className="hover:text-accent" href="#categories">{s.title}</a></li>)}</ul></div>
        <div><h3 className="mb-3 font-bold text-white">Contact</h3>
          <p className="text-sm">WhatsApp: <a className="hover:text-accent" href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer">{BUSINESS.phoneDisplay}</a></p>
          <address className="mt-3 text-sm not-italic">{BUSINESS.addressLines.map(l => <span key={l} className="block">{l}</span>)}</address></div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 text-sm">© 2026 Hi Tech Solutions. All Rights Reserved.</p>
    </footer>)
}
