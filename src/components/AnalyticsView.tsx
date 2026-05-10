'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { TrendingUp, TrendingDown, ChevronUp, ChevronDown } from 'lucide-react'
import { MOCK_CLAIMS, Claim, getRiskColor, getRiskBg } from '@/lib/data'
import { FraudTrendChart, RiskDistributionChart, SavingsChart, FraudIndicatorsPanel, GlassCard } from './Charts'
import { format } from 'date-fns'

const KPI_CARDS = [
  { label: 'Total Claims Analyzed', value: '284', change: '+18%', up: true, color: '#3B7BFF' },
  { label: 'Fraud Rate', value: '31.4%', change: '+2.1%', up: true, color: '#FF3B3B' },
  { label: 'Avg Detection Time', value: '1.8s', change: '-0.4s', up: false, color: '#22C55E' },
  { label: 'False Positive Rate', value: '2.7%', change: '-0.5%', up: false, color: '#F59E0B' },
]

type SortKey = 'riskScore' | 'amount' | 'date'
type SortDir = 'asc' | 'desc'

function MiniRiskBar({ score }: { score: number }) {
  const color = score >= 80 ? '#FF3B3B' : score >= 60 ? '#F97316' : score >= 40 ? '#EAB308' : '#22C55E'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full overflow-hidden max-w-[80px]" style={{ background: 'var(--glass-border)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      <span className="text-xs font-bold" style={{ color }}>{score}</span>
    </div>
  )
}

export default function AnalyticsView() {
  const [sortKey, setSortKey] = useState<SortKey>('riskScore')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  const sorted = [...MOCK_CLAIMS].sort((a, b) => {
    let aVal: number, bVal: number
    if (sortKey === 'riskScore') { aVal = a.riskScore; bVal = b.riskScore }
    else if (sortKey === 'amount') { aVal = a.amount; bVal = b.amount }
    else { aVal = new Date(a.date).getTime(); bVal = new Date(b.date).getTime() }
    return sortDir === 'desc' ? bVal - aVal : aVal - bVal
  })

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))
    else { setSortKey(key); setSortDir('desc') }
  }

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <ChevronUp className="w-3 h-3 opacity-20" />
    return sortDir === 'desc' ? <ChevronDown className="w-3 h-3 text-accent-blue" /> : <ChevronUp className="w-3 h-3 text-accent-blue" />
  }

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_CARDS.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            className="glass-card rounded-2xl p-4 relative overflow-hidden"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none"
              style={{ background: `radial-gradient(circle, ${kpi.color}10 0%, transparent 70%)`, transform: 'translate(40%,-40%)' }}
            />
            <div className="text-[10px] text-text-muted uppercase tracking-wider mb-2">{kpi.label}</div>
            <div className="font-display font-bold text-2xl mb-1" style={{ color: kpi.color }}>
              {kpi.value}
            </div>
            <div className={`flex items-center gap-1 text-[11px] font-medium ${kpi.up ? 'text-risk-high' : 'text-risk-low'}`}>
              {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {kpi.change} vs last month
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <FraudTrendChart />
        <RiskDistributionChart />
        <SavingsChart />
        <FraudIndicatorsPanel />
      </div>

      {/* Full claims table */}
      <GlassCard delay={0.3}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-text-primary text-sm">All Claims — Sorted by Risk</h3>
          <span className="text-[10px] text-text-muted">{MOCK_CLAIMS.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--table-border)' }}>
                <th className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider">Claim ID</th>
                <th className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider">Claimant</th>
                <th className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider">Type</th>
                <th
                  className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-primary transition-colors select-none"
                  onClick={() => handleSort('amount')}
                >
                  <div className="flex items-center gap-1">Amount <SortIcon k="amount" /></div>
                </th>
                <th
                  className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-primary transition-colors select-none"
                  onClick={() => handleSort('riskScore')}
                >
                  <div className="flex items-center gap-1">Risk Score <SortIcon k="riskScore" /></div>
                </th>
                <th className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider">Level</th>
                <th className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider">Status</th>
                <th
                  className="text-left px-3 py-2.5 text-[10px] text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-primary transition-colors select-none"
                  onClick={() => handleSort('date')}
                >
                  <div className="flex items-center gap-1">Date <SortIcon k="date" /></div>
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((claim: Claim, i: number) => {
                const riskColor = getRiskColor(claim.riskLevel)
                const riskBg = getRiskBg(claim.riskLevel)
                const statusMap = {
                  pending: { label: 'Pending', color: '#94A3B8', bg: 'rgba(148,163,184,0.1)' },
                  investigating: { label: 'Investigating', color: '#F97316', bg: 'rgba(249,115,22,0.1)' },
                  approved: { label: 'Approved', color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
                  rejected: { label: 'Rejected', color: '#FF3B3B', bg: 'rgba(255,59,59,0.1)' },
                }
                const status = statusMap[claim.status]
                return (
                  <motion.tr
                    key={claim.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="transition-colors last:border-0"
                    style={{ borderBottom: '1px solid var(--table-border)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--table-hover)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td className="px-3 py-3">
                      <span className="font-mono text-xs text-accent-blue">{claim.id}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-sm text-text-primary font-medium">{claim.claimant}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-xs text-text-secondary capitalize">{claim.type}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-sm font-semibold text-text-primary">${claim.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-3 py-3">
                      <MiniRiskBar score={claim.riskScore} />
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase"
                        style={{ backgroundColor: riskBg, color: riskColor }}>
                        {claim.riskLevel}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: status.bg, color: status.color }}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-xs text-text-muted">{format(new Date(claim.date), 'MMM d, yyyy')}</span>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
