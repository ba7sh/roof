import type { LucideIcon } from 'lucide-react'
import {
  Home,
  Hammer,
  CloudLightning,
  Wind,
  Droplets,
  Zap,
} from 'lucide-react'

export type Service = {
  id: string
  name: string
  tagline: string
  description: string
  icon: LucideIcon
  priceFrom: string
  eta: string
  popular?: boolean
}

export const services: Service[] = [
  {
    id: 'roof-repair',
    name: 'Roof Repair',
    tagline: 'Leaks, missing shingles, flashing',
    description:
      'Fast, warrantied repairs for leaks and damaged shingles, diagnosed by AI photo analysis before we arrive.',
    icon: Home,
    priceFrom: '$350',
    eta: 'Same day',
    popular: true,
  },
  {
    id: 'roof-replacement',
    name: 'Roof Replacement',
    tagline: 'Full tear-off & premium install',
    description:
      'Complete roof replacement with premium materials, financing options, and a 25-year workmanship warranty.',
    icon: Hammer,
    priceFrom: '$8,900',
    eta: '2–4 days',
  },
  {
    id: 'storm-damage',
    name: 'Storm Damage',
    tagline: 'Insurance claim specialists',
    description:
      'We document damage with AI, file your insurance claim, and restore your home end to end.',
    icon: CloudLightning,
    priceFrom: 'Covered',
    eta: 'Emergency',
    popular: true,
  },
  {
    id: 'hvac-repair',
    name: 'HVAC Repair',
    tagline: 'Heating & cooling, done right',
    description:
      'Certified technicians diagnose and fix heating and cooling systems with upfront, transparent pricing.',
    icon: Wind,
    priceFrom: '$149',
    eta: 'Same day',
  },
  {
    id: 'emergency-plumbing',
    name: 'Emergency Plumbing',
    tagline: '24/7 burst pipes & leaks',
    description:
      'Round-the-clock response for burst pipes, water heaters, and drain emergencies.',
    icon: Droplets,
    priceFrom: '$189',
    eta: '24/7',
  },
  {
    id: 'electrical',
    name: 'Electrical Services',
    tagline: 'Panels, wiring & EV chargers',
    description:
      'Licensed electricians for panel upgrades, rewiring, EV charger installs, and safety inspections.',
    icon: Zap,
    priceFrom: '$129',
    eta: 'Next day',
  },
]

export type TrustStat = { value: string; label: string }
export const trustStats: TrustStat[] = [
  { value: '4.9', label: 'Google rating' },
  { value: '18k+', label: 'Jobs completed' },
  { value: '24/7', label: 'Emergency response' },
  { value: '25yr', label: 'Workmanship warranty' },
]

export const badges = [
  'Licensed & Insured',
  'BBB A+ Accredited',
  'GAF Master Elite',
  'EPA Certified',
  'OSHA Compliant',
]

export type Review = {
  name: string
  location: string
  rating: number
  text: string
  service: string
}
export const reviews: Review[] = [
  {
    name: 'Marcus Bell',
    location: 'Austin, TX',
    rating: 5,
    text: 'The AI estimate was scary accurate. Crew showed up same day and fixed the leak before the next storm. Unreal service.',
    service: 'Roof Repair',
  },
  {
    name: 'Priya Nair',
    location: 'Round Rock, TX',
    rating: 5,
    text: 'Uploaded a photo at 11pm, had a quote in minutes and an appointment booked automatically. This is how it should work.',
    service: 'Storm Damage',
  },
  {
    name: 'Dee Coleman',
    location: 'Cedar Park, TX',
    rating: 5,
    text: 'Transparent pricing, no surprises, and the customer portal kept me updated the whole time. Highly recommend.',
    service: 'HVAC Repair',
  },
]

export type Project = {
  id: string
  title: string
  service: string
  location: string
  timeline: string
  materials: string[]
  review: string
  before: string
  after: string
}
export const projects: Project[] = [
  {
    id: 'roof',
    title: 'Storm-Damaged Roof Restoration',
    service: 'Roof Replacement',
    location: 'Austin, TX',
    timeline: '3 days',
    materials: ['GAF Timberline HDZ', 'Synthetic underlayment', 'Ridge venting'],
    review: 'They handled everything with insurance. The new roof looks incredible.',
    before: '/images/roof-before.png',
    after: '/images/roof-after.png',
  },
  {
    id: 'kitchen',
    title: 'Full Kitchen Remodel',
    service: 'Kitchen Remodeling',
    location: 'Cedar Park, TX',
    timeline: '2 weeks',
    materials: ['Quartz countertops', 'Shaker cabinetry', 'LED lighting'],
    review: 'Our kitchen went from dated to dream. The team was flawless.',
    before: '/images/kitchen-before.png',
    after: '/images/kitchen-after.png',
  },
]

export type ServiceArea = {
  city: string
  response: string
  jobs: string
  x: number
  y: number
}
export const serviceAreas: ServiceArea[] = [
  { city: 'Austin', response: '38 min', jobs: '6,200+', x: 52, y: 60 },
  { city: 'Round Rock', response: '42 min', jobs: '2,100+', x: 58, y: 40 },
  { city: 'Cedar Park', response: '35 min', jobs: '1,850+', x: 40, y: 44 },
  { city: 'Georgetown', response: '48 min', jobs: '1,400+', x: 62, y: 26 },
  { city: 'Pflugerville', response: '40 min', jobs: '1,600+', x: 68, y: 52 },
  { city: 'San Marcos', response: '55 min', jobs: '980+', x: 44, y: 82 },
]
