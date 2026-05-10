'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Search, RefreshCw, Bell, Brain, Sun, Moon } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from './ThemeProvider'

const VIEW_META: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Real-time fraud detection overview' },
  claims: { title: 'Claims', subtitle: 'Review and investigate active claims' },
  analytics: { title: 'Analytics', subtitle: 'Fraud trends and financial insights' },
  'risk-engine': { title: 'Risk Engine', subtitle: 'AI-powered risk assessment' },
  'ai-assistant': { title: 'AI Assistant', subtitle: 'Conversational fraud intelligence' },
  alerts: { title: 'Alerts', subtitle: 'High-priority notifications' },
  settings: { title: 'Settings', subtitle: 'Platform configuration' },
}

interface TopbarProps {
  activeView: string
  onRefresh?: () => void
}

export default function Topbar({ activeView, onRefresh }: TopbarProps) {
  const [spinning, setSpinning] = useState(false)
  const { theme, toggle } = useTheme()
  const meta = VIEW_META[activeView] ?? VIEW_META.dashboard

  const handleRefresh = () => {
    if (spinning) return
    setSpinning(true)
    onRefresh?.()
    setTimeout(() => setSpinning(false), 1000)
  }

  return (
    <header
      className="h-[60px] flex-shrink-0 flex items-center gap-4 px-6 relative z-10"
      style={{
        background: 'var(--topbar-bg)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-section)',
      }}
    >
      {/* Title */}
      <div className="flex-shrink-0 w-52">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
          >
            <div className="font-display font-bold text-text-primary text-[15px] leading-tight">{meta.title}</div>
            <div className="text-text-muted text-[11px] leading-tight mt-0.5">{meta.subtitle}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Search bar */}
      <div className="flex-1 max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
          <input
            type="text"
            placeholder="Search claims, claimants, policies..."
            className="w-full h-8 pl-9 pr-14 rounded-lg text-sm text-text-secondary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent-blue/40 transition-all"
            style={{ background: 'var(--input-bg)', border: '1px solid var(--input-border)' }}
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
            <kbd
              className="text-[9px] px-1.5 py-0.5 rounded font-mono text-text-muted"
              style={{ background: 'var(--input-bg)', border: '1px solid var(--input-border)' }}
            >
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* LIVE pill */}
        <div
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
          style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-status-live animate-pulse" />
          <span className="text-[11px] font-semibold text-status-live">LIVE</span>
        </div>

        {/* Refresh */}
        <button
          onClick={handleRefresh}
          className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${spinning ? 'animate-spin' : ''}`} />
        </button>

        {/* Bell */}
        <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors relative">
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-risk-high text-white text-[9px] font-bold flex items-center justify-center">
            3
          </span>
        </button>

        {/* Day/Night toggle */}
        <motion.button
          onClick={toggle}
          whileTap={{ scale: 0.92 }}
          className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-accent-blue transition-colors"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <AnimatePresence mode="wait">
            {theme === 'dark' ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-3.5 h-3.5" />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-3.5 h-3.5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Claude AI pill */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.22)' }}
        >
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-accent-purple" />
            <div className="absolute inset-0 rounded-full bg-accent-purple animate-ping opacity-40" />
          </div>
          <Brain className="w-3.5 h-3.5 text-accent-purple" />
          <span className="text-xs font-semibold text-accent-purple">Claude AI</span>
        </div>
      </div>
    </header>
  )
}
