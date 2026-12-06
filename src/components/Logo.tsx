import { Wrench } from './Icons'
/**
 * CUSTOM LOGO PLACEHOLDER — replace this component's contents with your client's logo.
 * e.g. return <img src="/logo.png" alt="Hi Tech Solutions logo" className="h-10" />
 */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-soft"><Wrench className="h-5 w-5" /></span>
      <span className={`text-lg font-extrabold leading-none tracking-tight ${light ? 'text-white' : 'text-primary'}`}>Hi Tech<span className="block text-[11px] font-semibold uppercase tracking-[.2em] text-accent">Solutions</span></span>
    </span>)
}
