export type RiskLevel = 'critical' | 'high' | 'medium' | 'low'

export interface Claim {
  id: string
  claimant: string
  policy: string
  type: 'auto' | 'health' | 'property' | 'life'
  amount: number
  date: string
  riskScore: number
  riskLevel: RiskLevel
  status: 'pending' | 'investigating' | 'approved' | 'rejected'
  flags: string[]
  location: string
  description: string
}

export const MOCK_CLAIMS: Claim[] = [
  {
    id: 'CLM-2024-001',
    claimant: 'Gabriel Mutua',
    policy: 'POL-AUTO-8821',
    type: 'auto',
    amount: 3450,
    date: '2024-11-14',
    riskScore: 85,
    riskLevel: 'high',
    status: 'investigating',
    flags: ['3rd claim in 6 months', 'Accident at 3:00 AM', 'No independent witnesses', 'Same repair shop used twice'],
    location: 'Nairobi CBD, Nairobi',
    description: 'Claimant reports collision with uninsured motorist at Tom Mboya Street at 3 AM. Third vehicle claim filed in six months. Repair shop is a known associate. No police report filed within 24 hours.',
  },
  {
    id: 'CLM-2024-002',
    claimant: 'Faith Wanjiku',
    policy: 'POL-HLTH-4430',
    type: 'health',
    amount: 9250,
    date: '2024-11-10',
    riskScore: 94,
    riskLevel: 'critical',
    status: 'investigating',
    flags: ['Duplicate procedures billed', 'Inflated hospital charges', 'Provider under investigation', 'Overlapping admission dates'],
    location: 'Mombasa Island, Mombasa',
    description: 'Hospital claim includes duplicate billing for surgical procedures on overlapping dates. Provider (Coastal Medical Centre) is currently under regulatory review. Charges are 340% above average for listed procedures.',
  },
  {
    id: 'CLM-2024-003',
    claimant: 'David Omondi',
    policy: 'POL-PROP-2291',
    type: 'property',
    amount: 21700,
    date: '2024-11-08',
    riskScore: 91,
    riskLevel: 'critical',
    status: 'investigating',
    flags: ['Business financially distressed', 'Recent policy increase (300%)', 'Origin of fire suspicious', 'Security footage unavailable'],
    location: 'Kisumu CBD, Kisumu',
    description: 'Fire destroyed commercial warehouse. Owner increased coverage by 300% three months prior. Business showed 60% revenue decline in previous year. Fire origin inconclusive. CCTV system was offline during incident.',
  },
  {
    id: 'CLM-2024-004',
    claimant: 'Sarah Kamau',
    policy: 'POL-LIFE-0074',
    type: 'life',
    amount: 38800,
    date: '2024-11-05',
    riskScore: 78,
    riskLevel: 'high',
    status: 'investigating',
    flags: ['Beneficiary changed 45 days prior', 'Policy doubled 2 months ago', 'Circumstances under review', 'No corroborating medical history'],
    location: 'Nakuru Town, Nakuru',
    description: 'Life insurance claim following sudden illness. Beneficiary was changed 45 days before death. Policy sum was doubled 60 days prior with no corresponding medical exam. Claimed deceased had no prior medical history on file.',
  },
  {
    id: 'CLM-2024-005',
    claimant: 'James Kipchoge',
    policy: 'POL-AUTO-5512',
    type: 'auto',
    amount: 1380,
    date: '2024-11-12',
    riskScore: 18,
    riskLevel: 'low',
    status: 'approved',
    flags: [],
    location: 'Eldoret Town, Uasin Gishu',
    description: 'Rear-end collision at Eldoret junction. OB number filed within 2 hours. Two independent witnesses provided statements. Fault clearly attributed to third party. Repair estimate verified by independent assessor.',
  },
  {
    id: 'CLM-2024-006',
    claimant: 'Mary Atieno',
    policy: 'POL-HLTH-7743',
    type: 'health',
    amount: 5280,
    date: '2024-11-09',
    riskScore: 82,
    riskLevel: 'high',
    status: 'investigating',
    flags: ['Bills from two hospitals on same dates', 'Phantom specialist charges', 'Inconsistent discharge records', 'Prior billing anomalies in 2023'],
    location: 'Thika Road, Kiambu',
    description: 'Health claim includes charges from two separate hospitals for the same admission period. Specialist consultation fees listed without matching appointments. Patient discharge records conflict across facilities. Similar pattern flagged in previous year.',
  },
  {
    id: 'CLM-2024-007',
    claimant: 'Peter Njoroge',
    policy: 'POL-PROP-8834',
    type: 'property',
    amount: 7350,
    date: '2024-11-11',
    riskScore: 45,
    riskLevel: 'medium',
    status: 'pending',
    flags: ['Inventory list submitted late', 'Minor inconsistencies in valuation'],
    location: 'Nyeri Town, Nyeri',
    description: 'Burglary claim for residential property. Police report filed. Some items on inventory list have inconsistent valuations compared to market prices. Inventory list was submitted 18 days after the reported incident.',
  },
  {
    id: 'CLM-2024-008',
    claimant: 'Agnes Wambua',
    policy: 'POL-AUTO-3367',
    type: 'auto',
    amount: 2490,
    date: '2024-11-13',
    riskScore: 76,
    riskLevel: 'high',
    status: 'investigating',
    flags: ['Both drivers have same insurer', 'Accident on private road', 'Damage inconsistent with impact', 'Both parties declined hospital'],
    location: 'Machakos Town, Machakos',
    description: 'Two-vehicle collision on private road. Both drivers insured with same provider. Vehicle damage pattern is inconsistent with described impact speed. Both drivers declined medical attention despite reporting injuries. Witness is related to one claimant.',
  },
]

export interface MonthlyFraudData {
  month: string
  detected: number
  prevented: number
  savings: number
}

export const MONTHLY_FRAUD_DATA: MonthlyFraudData[] = [
  { month: 'Jan', detected: 42, prevented: 38, savings: 1.4 },
  { month: 'Feb', detected: 58, prevented: 51, savings: 2.1 },
  { month: 'Mar', detected: 67, prevented: 59, savings: 3.8 },
  { month: 'Apr', detected: 71, prevented: 65, savings: 5.2 },
  { month: 'May', detected: 79, prevented: 72, savings: 8.9 },
  { month: 'Jun', detected: 84, prevented: 76, savings: 13.9 },
]

export interface RiskDistributionItem {
  name: string
  value: number
  color: string
}

export const RISK_DISTRIBUTION: RiskDistributionItem[] = [
  { name: 'Critical', value: 23, color: '#FF3B3B' },
  { name: 'High', value: 35, color: '#F97316' },
  { name: 'Medium', value: 28, color: '#EAB308' },
  { name: 'Low', value: 14, color: '#22C55E' },
]

export interface FraudIndicator {
  label: string
  count: number
  trend: string
  severity: RiskLevel
}

export const FRAUD_INDICATORS: FraudIndicator[] = [
  { label: 'Multiple Claims Pattern', count: 34, trend: '+12%', severity: 'high' },
  { label: 'Document Forgery', count: 28, trend: '+8%', severity: 'critical' },
  { label: 'Staged Accidents', count: 22, trend: '-3%', severity: 'high' },
  { label: 'Medical Billing Fraud', count: 19, trend: '+15%', severity: 'critical' },
  { label: 'Phantom Policies', count: 15, trend: '+5%', severity: 'medium' },
  { label: 'Identity Theft', count: 11, trend: '-2%', severity: 'high' },
]

export const getRiskColor = (level: RiskLevel): string => {
  const colors: Record<RiskLevel, string> = {
    critical: '#FF3B3B',
    high: '#F97316',
    medium: '#EAB308',
    low: '#22C55E',
  }
  return colors[level]
}

export const getRiskBg = (level: RiskLevel): string => {
  const colors: Record<RiskLevel, string> = {
    critical: 'rgba(255, 59, 59, 0.12)',
    high: 'rgba(249, 115, 22, 0.12)',
    medium: 'rgba(234, 179, 8, 0.12)',
    low: 'rgba(34, 197, 94, 0.12)',
  }
  return colors[level]
}
