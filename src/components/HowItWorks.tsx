import Reveal from './Reveal'
const STEPS = ['Choose Your Appliance', 'Send Your Enquiry Through WhatsApp', 'Connect With Hi Tech Solutions']
export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal><h2 className="text-center text-3xl font-extrabold text-primary sm:text-4xl">How It Works</h2></Reveal>
      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
        <div className="absolute left-6 top-6 h-[calc(100%-3rem)] w-0.5 bg-secondary/25 md:left-[16.6%] md:right-[16.6%] md:h-0.5 md:w-auto" aria-hidden="true" />
        {STEPS.map((s, i) => (
          <Reveal key={s} delay={i * 100}>
            <li className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-secondary to-primary text-lg font-extrabold text-white shadow-soft">{i + 1}</span>
              <div><h3 className="text-lg font-bold text-primary md:max-w-[14rem]">{s}</h3></div>
            </li>
          </Reveal>))}
      </ol>
    </section>)
}
