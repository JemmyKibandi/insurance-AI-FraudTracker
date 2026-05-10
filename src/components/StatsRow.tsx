'use client'

import { motion } from 'framer-motion'
import { FileWarning, TrendingUp, TrendingDown, Activity, CheckCircle2, DollarSign } from 'lucide-react'

interface StatCard {
  label: string
  value: string
  trend: string
  trendUp: boolean
  icon: React.ElementType
  color: string
  glow: string
  iconBg: string
}

const STATS: StatCard[] = [
  {
    label: 'Claims Detected',
    value: '84',
    trend: '+12% this month',
    trendUp: true,
    icon: FileWarning,
    color: '#FF3B3B',
    glow: 'rgba(255,59,59,0.15)',
    iconBg: 'rgba(255,59,59,0.12)',
  },
  {
    label: 'Fraud Savings',
    value: '$13.9M',
    trend: '+24% vs last month',
    trendUp: true,
    icon: DollarSign,
    color: '#22C55E',
    glow: 'rgba(34,197,94,0.15)',
    iconBg: 'rgba(34,197,94,0.12)',
  },
  {
    label: 'Active Investigations',
    value: '23',
    trend: '+3 since yesterday',
    trendUp: true,
    icon: Activity,
    color: '#3B7BFF',
    glow: 'rgba(59,123,255,0.15)',
    iconBg: 'rgba(59,123,255,0.12)',
  },
  {
    label: 'Accuracy Rate',
    value: '97.3%',
    trend: '-0.2% from peak',
    trendUp: false,
    icon: CheckCircle2,
    color: '#F59E0B',
    glow: 'rgba(245,158,11,0.15)',
    iconBg: 'rgba(245,158,11,0.12)',
  },
]

export default function StatsRow() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="glass-card rounded-2xl p-5 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.4 }}
          whileHover={{ y: -2, transition: { duration: 0.15 } }}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${stat.color}60, transparent)` }}
          />

          {/* Ambient glow corner */}
          <div
            className="absolute top-0 right-0 w-28 h-28 rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${stat.glow} 0%, transparent 70%)`,
              transform: 'translate(40%, -40%)',
            }}
          />

          <div className="flex items-start justify-between mb-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: stat.iconBg, border: `1px solid ${stat.color}20` }}
            >
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
          </div>

          <div className="font-display font-bold text-2xl text-text-primary mb-1">
            {stat.value}
          </div>
          <div className="text-text-secondary text-xs mb-3">{stat.label}</div>

          <div className={`flex items-center gap-1 text-[11px] font-medium ${stat.trendUp ? 'text-risk-low' : 'text-text-muted'}`}>
            {stat.trendUp ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{stat.trend}</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
