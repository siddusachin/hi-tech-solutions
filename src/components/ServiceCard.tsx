import type { Service } from '../data'
import Art from './Art'
import WhatsAppButton from './WhatsAppButton'
import { Check } from './Icons'
export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_40px_-16px_rgba(18,59,102,.35)]">
      <div className="overflow-hidden bg-gradient-to-br from-[#E3F1FD] to-white">
        {service.image
          ? <img src={service.image} alt={`${service.title} in Chennai`} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
          : <Art kind={service.id} className="h-48 w-full p-4 transition duration-500 group-hover:scale-105" />}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold text-primary">{service.title}</h3>
        <p className="mt-2 text-ink/70">{service.description}</p>
        <ul className="mt-4 space-y-1.5">
          {service.highlights.map(h => <li key={h} className="flex items-center gap-2 text-sm font-semibold"><Check className="h-4 w-4 text-secondary" />{h}</li>)}
        </ul>
        <WhatsAppButton message={service.message} className="mt-6 w-full">Enquire on WhatsApp</WhatsAppButton>
      </div>
    </article>)
}
