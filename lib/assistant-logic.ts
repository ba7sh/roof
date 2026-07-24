export type Topic = 'roof' | 'hvac' | 'plumbing' | 'electrical' | 'remodel' | 'other'

export type TopicConfig = {
  id: Topic
  label: string
  keywords: string[]
  estimate: { low: number; high: number; timeline: string }
  vision: {
    problem: string
    severity: 'Low' | 'Moderate' | 'High'
    urgency: string
    recommendation: string
  }
  recommendedService: string
}

export const topics: TopicConfig[] = [
  {
    id: 'roof',
    label: 'Roof leak or damage',
    keywords: ['roof', 'leak', 'leaking', 'shingle', 'gutter', 'storm', 'ceiling', 'water stain'],
    estimate: { low: 850, high: 3200, timeline: '1–3 days' },
    vision: {
      problem: 'Missing & lifted shingles with underlayment exposure detected',
      severity: 'High',
      urgency: 'Professional inspection within 24 hours',
      recommendation: 'Temporary seal + full shingle section replacement',
    },
    recommendedService: 'Roof Repair',
  },
  {
    id: 'hvac',
    label: 'Heating or cooling',
    keywords: ['hvac', 'ac', 'air condition', 'heat', 'furnace', 'cooling', 'thermostat', 'no cold air'],
    estimate: { low: 149, high: 2400, timeline: 'Same day' },
    vision: {
      problem: 'Frozen evaporator coil and restricted airflow detected',
      severity: 'Moderate',
      urgency: 'Service recommended within 48 hours',
      recommendation: 'Coil cleaning, refrigerant check, filter replacement',
    },
    recommendedService: 'HVAC Repair',
  },
  {
    id: 'plumbing',
    label: 'Plumbing or water',
    keywords: ['plumb', 'pipe', 'burst', 'drain', 'clog', 'water heater', 'faucet', 'toilet', 'sewer'],
    estimate: { low: 189, high: 1500, timeline: 'Same day' },
    vision: {
      problem: 'Active pipe joint leak with early water damage detected',
      severity: 'High',
      urgency: 'Immediate response recommended',
      recommendation: 'Shut-off, joint repair, and moisture assessment',
    },
    recommendedService: 'Emergency Plumbing',
  },
  {
    id: 'electrical',
    label: 'Electrical issue',
    keywords: ['electric', 'outlet', 'breaker', 'panel', 'wiring', 'spark', 'power', 'ev charger'],
    estimate: { low: 129, high: 3000, timeline: 'Next day' },
    vision: {
      problem: 'Overheated breaker terminal and scorching detected',
      severity: 'High',
      urgency: 'Do not use circuit — inspection within 24 hours',
      recommendation: 'Panel diagnostic and breaker/wiring replacement',
    },
    recommendedService: 'Electrical Services',
  },
  {
    id: 'remodel',
    label: 'Remodel project',
    keywords: ['remodel', 'renovation', 'kitchen', 'bathroom', 'upgrade', 'design'],
    estimate: { low: 6500, high: 24000, timeline: '2–4 weeks' },
    vision: {
      problem: 'Space assessed — cabinetry and surfaces flagged for upgrade',
      severity: 'Low',
      urgency: 'Design consultation at your convenience',
      recommendation: 'In-home measurement and 3D design proposal',
    },
    recommendedService: 'Kitchen & Bath Remodeling',
  },
]

export const emergencyKeywords = [
  'emergency',
  'flood',
  'burst',
  'sparking',
  'smoke',
  'gas',
  'no power',
  'sewage',
  'urgent',
  'asap',
  'now',
]

export function detectTopic(text: string): Topic | null {
  const t = text.toLowerCase()
  for (const topic of topics) {
    if (topic.keywords.some((k) => t.includes(k))) return topic.id
  }
  return null
}

export function detectEmergency(text: string): boolean {
  const t = text.toLowerCase()
  return emergencyKeywords.some((k) => t.includes(k))
}

export function getTopic(id: Topic): TopicConfig {
  return topics.find((t) => t.id === id) ?? topics[topics.length - 1]
}

export function currency(n: number): string {
  return `$${n.toLocaleString('en-US')}`
}
