export const BUSINESS = {
  name: 'Hi Tech Solutions',
  proprietor: 'Aravindan M.P',
  phoneDisplay: '8124921931',
  whatsapp: '919124921931',
  addressLines: ['No. 44, Kennedy Square,', '1st North Street,', 'Sembium,', 'Chennai – 600011.'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('No. 44, Kennedy Square, 1st North Street, Sembium, Chennai 600011'),
  defaultMessage: 'Hello Hi Tech Solutions, I would like to enquire about your home appliance repair and service.',
}

export type ArtKind = 'washer' | 'fridge' | 'ro' | 'microwave' | 'cctv' | 'sales'
export interface Service {
  id: ArtKind; title: string; description: string; highlights: string[]; message: string
  /** Optional: set a photo URL (e.g. '/images/washer.jpg') to replace the illustration */
  image?: string
}

export const SERVICES: Service[] = [
  { id: 'washer', title: 'Washing Machine Service', description: 'Professional washing machine repair, installation, and maintenance.',
    highlights: ['Repair', 'Installation', 'Maintenance'], message: 'Hello Hi Tech Solutions, I would like to enquire about washing machine repair and service.' },
  { id: 'fridge', title: 'Refrigerator Service', description: 'Reliable refrigerator repair, installation, and maintenance.',
    highlights: ['Repair', 'Installation', 'Maintenance'], message: 'Hello Hi Tech Solutions, I would like to enquire about refrigerator repair and service.' },
  { id: 'ro', title: 'RO Water Purifier Service', description: 'RO water purifier installation, repair, and maintenance.',
    highlights: ['Installation', 'Repair', 'Maintenance'], message: 'Hello Hi Tech Solutions, I would like to enquire about RO water purifier installation or service.' },
  { id: 'microwave', title: 'Microwave Oven Service', description: 'Microwave oven repair, installation, and general servicing.',
    highlights: ['Repair', 'Installation', 'General servicing'], message: 'Hello Hi Tech Solutions, I would like to enquire about microwave oven repair and service.' },
  { id: 'cctv', title: 'CCTV Camera Service', description: 'CCTV camera installation, repair, and maintenance for homes and businesses.',
    highlights: ['Installation', 'Repair', 'Homes & businesses'], message: 'Hello Hi Tech Solutions, I would like to enquire about CCTV camera installation and service.' },
  { id: 'sales', title: 'Home Appliance Sales', description: 'Explore home appliances and enquire about available products.',
    highlights: ['Home appliances', 'Product enquiries', 'Sales support'], message: 'Hello Hi Tech Solutions, I would like to enquire about home appliance sales.' },
]

export const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Categories', href: '#categories' },
  { label: 'Contact', href: '#contact' },
]
export const waLink = (message: string) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`
