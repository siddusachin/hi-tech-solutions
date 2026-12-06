import { BUSINESS } from '../data'
import Reveal from './Reveal'
import WhatsAppButton from './WhatsAppButton'
import { User, Phone, Pin, Wrench } from './Icons'
export default function ContactSection() {
  const row = (Icon: typeof User, label: string, value: string) => (
    <div className="flex items-center gap-4 rounded-2xl bg-bg p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-secondary shadow-soft"><Icon className="h-5 w-5" /></span>
      <div><p className="text-xs font-bold uppercase tracking-wider text-ink/50">{label}</p><p className="font-bold text-primary">{value}</p></div>
    </div>)
  return (
    <section id="contact" className="bg-gradient-to-b from-bg to-[#E3F1FD] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal><h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold text-primary sm:text-4xl">Get in Touch With Hi Tech Solutions</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal><div className="h-full space-y-3 rounded-3xl bg-white p-7 shadow-soft">
            {row(Wrench, 'Business Name', BUSINESS.name)}
            {row(User, 'Proprietor', BUSINESS.proprietor)}
            {row(Phone, 'Phone / WhatsApp', BUSINESS.phoneDisplay)}
            <WhatsAppButton message={BUSINESS.defaultMessage} className="mt-2 w-full py-4">Chat on WhatsApp</WhatsAppButton>
          </div></Reveal>
          <Reveal delay={100}><div className="flex h-full flex-col rounded-3xl bg-primary p-7 text-white shadow-soft">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent"><Pin /></span>
            <h3 className="mt-4 text-xl font-bold">Our Address</h3>
            <address className="mt-2 flex-1 not-italic leading-relaxed text-white/80">{BUSINESS.addressLines.map(l => <span key={l} className="block">{l}</span>)}</address>
            <a href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5 hover:bg-accent hover:text-white"><Pin className="h-4 w-4" /> View on Map</a>
          </div></Reveal>
        </div>
      </div>
    </section>)
}
