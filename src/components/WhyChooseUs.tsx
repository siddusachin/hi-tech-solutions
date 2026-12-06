import Reveal from './Reveal'
import { Layers, Wrench, Chat, Tag, Pin } from './Icons'
const ITEMS = [
  { icon: Layers, title: 'Multiple Appliance Service Solutions', text: 'Washing machines, refrigerators, RO purifiers, microwave ovens and CCTV cameras.' },
  { icon: Wrench, title: 'Repair, Installation & Maintenance', text: 'One place for fixing, setting up and maintaining your appliances.' },
  { icon: Chat, title: 'Convenient WhatsApp Enquiry', text: 'Send your enquiry in a tap with a message ready to go.' },
  { icon: Tag, title: 'Home Appliance Sales', text: 'Enquire about available home appliances alongside your service needs.' },
  { icon: Pin, title: 'Local Service in Chennai', text: 'Based in Sembium and serving customers in Chennai.' },
]
export default function WhyChooseUs() {
  return (
    <section className="bg-primary py-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal><h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold sm:text-4xl">Why Choose Hi Tech Solutions?</h2></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 60}>
              <div className="h-full rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-white"><Icon /></span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm text-white/70">{text}</p>
              </div>
            </Reveal>))}
        </div>
      </div>
    </section>)
}
