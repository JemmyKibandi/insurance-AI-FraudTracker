'use client'

import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar,
} from 'recharts'
import { MONTHLY_FRAUD_DATA, RISK_DISTRIBUTION, FRAUD_INDICATORS, getRiskColor } from '@/lib/data'
import { TrendingUp, TrendingDown } from 'lucide-react'

export function GlassCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={`glass-card rounded-2xl p-5 ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      {children}
    </motion.div>
  )
}

function ChartTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="font-display font-semibold text-text-primary text-sm mb-4">{children}</h3>
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div
      className="rounded-xl px-3 py-2.5 text-xs shadow-glass-lg"
      style={{
        background: 'var(--tooltip-bg)',
        border: '1px solid var(--tooltip-border)',
        backdropFilter: 'blur(12px)',
        color: 'var(--tooltip-text)',
      }}
    >
      <p className="mb-1.5 font-medium" style={{ color: 'var(--tooltip-secondary)' }}>{label}</p>
      {payload.map((p: { name: string; color: string; value: number }) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span style={{ color: 'var(--tooltip-secondary)' }} className="capitalize">{p.name}:</span>
          <span className="font-semibold" style={{ color: 'var(--tooltip-text)' }}>
            {p.name === 'savings' ? `$${p.value}M` : p.value}
          </span>
        </div>
      ))}
    </div>
  )
}

export function FraudTrendChart() {
  return (
    <GlassCard delay={0.1}>
      <ChartTitle>Fraud Detection Trend</ChartTitle>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={MONTHLY_FRAUD_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="detectedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FF3B3B" stopOpacity={0.22} />
              <stop offset="95%" stopColor="#FF3B3B" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="preventedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22C55E" stopOpacity={0.18} />
              <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
          <XAxis dataKey="month" tick={{ fill: 'var(--chart-tick)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--chart-tick)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="detected" stroke="#FF3B3B" strokeWidth={2} fill="url(#detectedGrad)" />
          <Area type="monotone" dataKey="prevented" stroke="#22C55E" strokeWidth={2} fill="url(#preventedGrad)" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-4 mt-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-risk-critical" />
          <span className="text-[10px] text-text-muted">Detected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-risk-low" />
          <span className="text-[10px] text-text-muted">Prevented</span>
        </div>
      </div>
    </GlassCard>
  )
}

export function RiskDistributionChart() {
  const total = RISK_DISTRIBUTION.reduce((s, d) => s + d.value, 0)

  return (
    <GlassCard delay={0.15}>
      <ChartTitle>Risk Distribution</ChartTitle>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={140} height={140}>
          <PieChart>
            <Pie data={RISK_DISTRIBUTION} cx="50%" cy="50%" innerRadius={42} outerRadius={60} dataKey="value" strokeWidth={0}>
              {RISK_DISTRIBUTION.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const p = payload[0].payload as any
                return (
                  <div
                    className="rounded-lg px-2 py-1.5 text-[11px]"
                    style={{ background: 'var(--tooltip-bg)', border: '1px solid var(--tooltip-border)' }}
                  >
                    <span style={{ color: p.color }}>{p.name}: </span>
                    <span className="font-semibold" style={{ color: 'var(--tooltip-text)' }}>{p.value}%</span>
                  </div>
                )
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2.5">
          {RISK_DISTRIBUTION.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-text-secondary">{item.name}</span>
                <span className="font-semibold" style={{ color: item.color }}>{item.value}%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--glass-border)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / total) * 100}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  )
}

export function SavingsChart() {
  return (
    <GlassCard delay={0.2}>
      <ChartTitle>Fraud Savings (USD Millions)</ChartTitle>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={MONTHLY_FRAUD_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
          <XAxis dataKey="month" tick={{ fill: 'var(--chart-tick)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--chart-tick)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="savings" fill="#3B7BFF" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  )
}

export function FraudIndicatorsPanel() {
  return (
    <GlassCard delay={0.25}>
      <ChartTitle>Top Fraud Indicators</ChartTitle>
      <div className="space-y-3">
        {FRAUD_INDICATORS.map((indicator, i) => {
          const maxCount = Math.max(...FRAUD_INDICATORS.map((f) => f.count))
          const pct = (indicator.count / maxCount) * 100
          const color = getRiskColor(indicator.severity)
          const isUp = indicator.trend.startsWith('+')

          return (
            <motion.div
              key={indicator.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-1 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-text-primary truncate">{indicator.label}</span>
                  <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
                    <span className="text-xs font-bold text-text-primary">{indicator.count}</span>
                    <div className={`flex items-center gap-0.5 text-[10px] font-semibold ${isUp ? 'text-risk-critical' : 'text-risk-low'}`}>
                      {isUp ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                      {indicator.trend}
                    </div>
                  </div>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: 'var(--glass-border)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 + i * 0.05 }}
                  />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </GlassCard>
  )
}
