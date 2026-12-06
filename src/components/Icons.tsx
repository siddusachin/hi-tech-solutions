import type { ReactNode } from 'react'
const I = ({ children, className = 'w-6 h-6' }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{children}</svg>)
type P = { className?: string }
export const Wrench = (p: P) => <I {...p}><path d="M14.7 6.3a4 4 0 0 0-5 5L3.5 17.5a2 2 0 0 0 3 3l6.2-6.2a4 4 0 0 0 5-5l-2.5 2.5-2.2-.5-.5-2.2z" /></I>
export const Layers = (p: P) => <I {...p}><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></I>
export const Chat = (p: P) => <I {...p}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></I>
export const Tag = (p: P) => <I {...p}><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1" /></I>
export const Pin = (p: P) => <I {...p}><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></I>
export const Phone = (p: P) => <I {...p}><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></I>
export const User = (p: P) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></I>
export const Check = (p: P) => <I {...p}><path d="m5 12 5 5 9-10" /></I>
export const Menu = (p: P) => <I {...p}><path d="M4 7h16M4 12h16M4 17h16" /></I>
export const Close = (p: P) => <I {...p}><path d="M6 6l12 12M18 6 6 18" /></I>
export const Arrow = (p: P) => <I {...p}><path d="M5 12h14m-6-6 6 6-6 6" /></I>
export const WhatsApp = ({ className = 'w-5 h-5' }: P) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true"><path d="M16 3C9 3 3.300 8.600 3.300 15.600c0 2.400.7 4.700 1.900 6.600L3 29l7.100-2.100a12.700 12.700 0 0 0 5.900 1.500c7 0 12.700-5.600 12.700-12.600S23 3 16 3zm0 23c-1.900 0-3.700-.5-5.300-1.500l-.4-.2-4.200 1.200 1.300-4-.3-.4a10.200 10.200 0 0 1-1.600-5.400C5.500 9.900 10.200 5.400 16 5.400s10.500 4.500 10.500 10.200S21.800 26 16 26zm5.800-7.600c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200s-.8 1-1 1.200-.4.200-.7.100a8.500 8.500 0 0 1-4.200-3.700c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400s-1 1-1 2.400 1.100 2.800 1.200 3c.2.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.500.7.600-.1 1.900-.8 2.200-1.500s.3-1.400.2-1.500-.3-.2-.6-.4z" /></svg>)
