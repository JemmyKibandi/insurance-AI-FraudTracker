'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, X, MapPin, Calendar, DollarSign, AlertTriangle, Loader2, FileText } from 'lucide-react'
import { MOCK_CLAIMS, Claim, RiskLevel, getRiskColor, getRiskBg } from '@/lib/data'
import { format } from 'date-fns'

type FilterLevel = 'all' | RiskLevel

function RiskBadge({ level, score }: { level: RiskLevel; score: number }) {
  const color = getRiskColor(level)
  const bg = getRiskBg(level)
  return (
    <div
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
      style={{ backgroundColor: bg, border: `1px solid ${color}25`, color }}
    >
      <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: color }} />
      {level} · {score}
    </div>
  )
}

function StatusBadge({ status }: { status: Claim['status'] }) {
  const map = {
    pending: { label: 'Pending', color: '#94A3B8', bg: 'rgba(148,163,184,0.1)' },
    investigating: { label: 'Investigating', color: '#F97316', bg: 'rgba(249,115,22,0.1)' },
    approved: { label: 'Approved', color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
    rejected: { label: 'Rejected', color: '#FF3B3B', bg: 'rgba(255,59,59,0.1)' },
  }
  const s = map[status]
  return (
    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium"
      style={{ backgroundColor: s.bg, color: s.color }}>
      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
      {s.label}
    </div>
  )
}

function formatAnalysisText(text: string) {
  return text.split('\n').map((line, i) => {
    if (line.startsWith('## ')) {
      return (
        <div key={i} className="mt-5 mb-2 first:mt-0">
          <h4 className="text-[11px] font-bold tracking-widest uppercase text-accent-blue border-b border-accent-blue/20 pb-1.5">
            {line.replace('## ', '')}
          </h4>
        </div>
      )
    }
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-semibold text-text-primary text-sm my-1">{line.replace(/\*\*/g, '')}</p>
    }
    if (line.match(/^[-•*]\s/)) {
      return (
        <div key={i} className="flex gap-2 text-sm text-text-secondary my-0.5">
          <span className="text-accent-blue mt-0.5 flex-shrink-0">›</span>
          <span>{line.replace(/^[-•*]\s/, '')}</span>
        </div>
      )
    }
    if (line.trim() === '') return <div key={i} className="h-1.5" />
    return <p key={i} className="text-sm text-text-secondary leading-relaxed">{line}</p>
  })
}

function AnalysisPanel({ claim, onClose }: { claim: Claim; onClose: () => void }) {
  const [mode, setMode] = useState<'full_analysis' | 'quick_score'>('full_analysis')
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    setLoading(true)
    setError('')
    setAnalysis('')
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claim, mode }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Analysis failed')
      setAnalysis(data.analysis)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const riskColor = getRiskColor(claim.riskLevel)

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="fixed right-0 top-0 bottom-0 w-[480px] glass-strong flex flex-col overflow-hidden z-40"
        style={{ borderLeft: '1px solid var(--glass-strong-border)' }}
        initial={{ x: 480 }}
        animate={{ x: 0 }}
        exit={{ x: 480 }}
        transition={{ type: 'spring', damping: 26, stiffness: 250 }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border-section)' }}>
          <div className="w-9 h-9 rounded-xl bg-gradient-blue-purple flex items-center justify-center shadow-glow-blue">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-display font-bold text-text-primary text-sm">{claim.id}</div>
            <div className="text-text-secondary text-xs truncate">{claim.claimant}</div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-2 gap-2 p-4 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border-section)' }}>
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <DollarSign className="w-3 h-3 text-text-muted" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Amount</span>
            </div>
            <div className="font-display font-bold text-text-primary">${claim.amount.toLocaleString()}</div>
          </div>
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <AlertTriangle className="w-3 h-3 text-text-muted" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Risk Score</span>
            </div>
            <div className="font-display font-bold" style={{ color: riskColor }}>{claim.riskScore}/100</div>
          </div>
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <MapPin className="w-3 h-3 text-text-muted" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Location</span>
            </div>
            <div className="text-sm text-text-primary font-medium truncate">{claim.location}</div>
          </div>
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <Calendar className="w-3 h-3 text-text-muted" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Date</span>
            </div>
            <div className="text-sm text-text-primary font-medium">{format(new Date(claim.date), 'MMM d, yyyy')}</div>
          </div>
        </div>

        {/* Flags */}
        {claim.flags.length > 0 && (
          <div className="px-4 py-3 flex-shrink-0" style={{ borderBottom: '1px solid var(--border-section)' }}>
            <div className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Red Flags</div>
            <div className="flex flex-wrap gap-1.5">
              {claim.flags.map((flag) => (
                <span key={flag} className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: 'rgba(255,59,59,0.1)', color: '#FF3B3B', border: '1px solid rgba(255,59,59,0.2)' }}>
                  {flag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Mode toggle + analyze */}
        <div className="px-4 py-3 flex-shrink-0 space-y-3"
          style={{ borderBottom: '1px solid var(--border-section)' }}>
          <div className="flex gap-2">
            {(['full_analysis', 'quick_score'] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                  mode === m ? 'text-accent-blue' : 'text-text-secondary hover:text-text-primary'
                }`}
                style={mode === m
                  ? { background: 'rgba(59,123,255,0.12)', border: '1px solid rgba(59,123,255,0.28)' }
                  : { background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }
                }
              >
                {m === 'full_analysis' ? 'Full Analysis' : 'Quick Score'}
              </button>
            ))}
          </div>
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-gradient-blue-purple text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-glow-blue hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" />Analyzing with Claude AI...</>
            ) : (
              <><Brain className="w-4 h-4" />Analyze Claim</>
            )}
          </button>
        </div>

        {/* Analysis output */}
        <div className="flex-1 overflow-y-auto p-4">
          {error && (
            <div className="rounded-xl p-3 text-sm" style={{ background: 'rgba(255,59,59,0.1)', border: '1px solid rgba(255,59,59,0.2)', color: '#FF3B3B' }}>
              {error}
            </div>
          )}
          {!analysis && !error && !loading && (
            <div className="flex flex-col items-center justify-center h-full text-center text-text-muted">
              <Brain className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-sm">Select a mode and click Analyze to get Claude AI&#39;s assessment.</p>
            </div>
          )}
          {analysis && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-0.5">
              {formatAnalysisText(analysis)}
            </motion.div>
          )}
        </div>
      </motion.div>
    </>
  )
}

const FILTER_LEVELS: { label: string; value: FilterLevel }[] = [
  { label: 'All', value: 'all' },
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
]

export default function ClaimsTable() {
  const [filter, setFilter] = useState<FilterLevel>('all')
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null)

  const filtered = filter === 'all' ? MOCK_CLAIMS : MOCK_CLAIMS.filter((c) => c.riskLevel === filter)

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-text-muted" />
          <h3 className="font-display font-semibold text-text-primary text-sm">Active Claims</h3>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-blue/15 text-accent-blue font-semibold">
            {MOCK_CLAIMS.length}
          </span>
        </div>
        <div className="flex gap-1">
          {FILTER_LEVELS.map((f) => {
            const color = f.value !== 'all' ? getRiskColor(f.value) : undefined
            return (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className="px-3 py-1 rounded-lg text-[11px] font-semibold transition-all"
                style={
                  filter === f.value
                    ? { backgroundColor: color ? `${color}15` : 'rgba(59,123,255,0.15)', borderWidth: 1, borderStyle: 'solid', borderColor: color ? `${color}30` : 'rgba(59,123,255,0.3)', color: color ?? '#3B7BFF' }
                    : { color: 'var(--text-muted)', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }
                }
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--table-border)' }}>
                {['Claim ID', 'Claimant', 'Type', 'Amount', 'Risk', 'Status', ''].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-[10px] font-semibold text-text-muted uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((claim, i) => (
                <motion.tr
                  key={claim.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setSelectedClaim(claim)}
                  className="cursor-pointer transition-colors group last:border-0"
                  style={{ borderBottom: '1px solid var(--table-border)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--table-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-accent-blue">{claim.id}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-text-primary">{claim.claimant}</div>
                    <div className="text-[10px] text-text-muted">{claim.policy}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-text-secondary capitalize">{claim.type}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold text-text-primary">${claim.amount.toLocaleString()}</span>
                  </td>
                  <td className="px-4 py-3">
                    <RiskBadge level={claim.riskLevel} score={claim.riskScore} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={claim.status} />
                  </td>
                  <td className="px-4 py-3">
                    <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(59,123,255,0.1)', border: '1px solid rgba(59,123,255,0.2)', color: '#3B7BFF' }}>
                      <Brain className="w-3 h-3" />AI
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedClaim && <AnalysisPanel claim={selectedClaim} onClose={() => setSelectedClaim(null)} />}
      </AnimatePresence>
    </div>
  )
}
