import { BUSINESS } from '../data'
import Art from './Art'
import WhatsAppButton from './WhatsAppButton'
import { Wrench, Arrow, Check } from './Icons'
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-white via-bg to-[#E3F1FD]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-secondary shadow-soft"><Wrench className="h-4 w-4" /> Sembium, Chennai</span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl">Expert Home Appliance Repair &amp; Service in <span className="text-secondary">Chennai</span></h1>
          <p className="mt-5 max-w-xl text-lg text-ink/75">Reliable repair, installation, and maintenance services for washing machines, refrigerators, RO water purifiers, microwave ovens, and CCTV cameras.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton message={BUSINESS.defaultMessage} variant="accent" className="px-7 py-4 text-base">Book a Service</WhatsAppButton>
            <a href="#categories" className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-7 py-4 text-base font-bold text-primary transition hover:-translate-y-0.5 hover:border-secondary hover:text-secondary">Explore Services <Arrow className="h-4 w-4" /></a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink/70">
            {['Repair', 'Installation', 'Maintenance', 'Sales'].map(t => <li key={t} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-secondary" />{t}</li>)}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="grid grid-cols-2 gap-4">
            {(['washer', 'fridge', 'ro', 'microwave'] as const).map((k, i) => (
              <div key={k} className={`floaty rounded-3xl bg-white p-4 shadow-soft ${i % 2 ? 'translate-y-6' : ''}`} style={{ animationDelay: `${i * 0.7}s` }}>
                <Art kind={k} className="h-auto w-full" />
              </div>))}
          </div>
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-primary px-5 py-3 text-white shadow-soft">
            <Wrench className="h-5 w-5 text-accent" /><span className="text-sm font-bold">Repair · Install · Maintain</span>
          </div>
        </div>
      </div>
    </section>)
}
