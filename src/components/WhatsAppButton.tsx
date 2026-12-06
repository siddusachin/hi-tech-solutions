import type { ReactNode } from 'react'
import { waLink } from '../data'
import { WhatsApp } from './Icons'
interface Props { message: string; children?: ReactNode; variant?: 'primary' | 'accent' | 'outline'; className?: string; icon?: boolean }
const styles = {
  primary: 'bg-[#25D366] text-white hover:bg-[#1ebe5b] shadow-soft',
  accent: 'bg-accent text-white hover:bg-[#f07a1c] shadow-soft',
  outline: 'border border-primary/20 bg-white text-primary hover:border-secondary hover:text-secondary',
}
/** Reusable WhatsApp CTA. Opens in a new tab on desktop; launches the WhatsApp app on mobile. */
export default function WhatsAppButton({ message, children = 'Enquire on WhatsApp', variant = 'primary', className = '', icon = true }: Props) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className}`}>
      {icon && <WhatsApp />}{children}
    </a>)
}
