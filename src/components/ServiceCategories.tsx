import { SERVICES } from '../data'
import ServiceCard from './ServiceCard'
import Reveal from './Reveal'
export default function ServiceCategories() {
  return (
    <section id="categories" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold text-primary sm:text-4xl">Home Appliance Repair &amp; Service</h2>
        <p className="mt-3 text-lg text-ink/70">Complete home appliance solutions, from installation and maintenance to repair and sales.</p>
      </Reveal>
      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 80}><ServiceCard service={s} /></Reveal>)}
      </div>
    </section>)
}
