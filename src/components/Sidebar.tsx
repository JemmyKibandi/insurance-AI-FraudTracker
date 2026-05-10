'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, FileText, BarChart3, Shield, Brain,
  Bell, Settings, ChevronRight, ChevronLeft, User,
} from 'lucide-react'
import { useState } from 'react'

interface SidebarProps {
  activeView: string
  onViewChange: (view: string) => void
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'claims', label: 'Claims', icon: FileText, badge: 8 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'risk-engine', label: 'Risk Engine', icon: Shield },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Brain },
]

const BOTTOM_ITEMS = [
  { id: 'alerts', label: 'Alerts', icon: Bell, badge: 3 },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex-shrink-0 h-screen glass-strong flex flex-col overflow-hidden z-20"
      style={{ borderRight: '1px solid var(--border-section)' }}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-16 z-30 w-6 h-6 rounded-full glass flex items-center justify-center text-text-secondary hover:text-accent-blue transition-all"
        style={{ border: '1px solid var(--glass-border)' }}
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5" style={{ borderBottom: '1px solid var(--border-section)' }}>
        <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-gradient-blue-purple flex items-center justify-center shadow-glow-blue">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden"
            >
              <div className="font-display font-bold text-text-primary text-base leading-tight whitespace-nowrap">
                FraudGuard
              </div>
              <div className="text-text-muted text-[10px] whitespace-nowrap">AI Platform</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-hidden">
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                nav-btn w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl transition-all duration-150 relative
                ${isActive ? 'nav-active text-text-primary' : 'text-text-secondary'}
              `}
              style={
                isActive
                  ? { background: 'rgba(59,123,255,0.12)', border: '1px solid rgba(59,123,255,0.25)' }
                  : { border: '1px solid transparent' }
              }
            >
              <item.icon
                className={`flex-shrink-0 ${isActive ? 'text-accent-blue' : 'text-text-muted'}`}
                style={{ width: 18, height: 18 }}
              />

              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="text-sm font-medium whitespace-nowrap flex-1 text-left"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {!collapsed && item.badge && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-accent-blue/20 text-accent-blue"
                >
                  {item.badge}
                </motion.span>
              )}

              {isActive && (
                <motion.div layoutId="active-indicator" className="absolute right-2 text-accent-blue">
                  <ChevronRight className="w-3.5 h-3.5" />
                </motion.div>
              )}
            </button>
          )
        })}
      </nav>

      {/* AI status card */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="mx-2 mb-3 rounded-xl p-3 overflow-hidden relative"
            style={{
              background: 'linear-gradient(135deg, rgba(59,123,255,0.12) 0%, rgba(124,58,237,0.09) 100%)',
              border: '1px solid rgba(59,123,255,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-status-live animate-pulse" />
              <span className="text-xs font-semibold text-accent-blue">AI Engine Active</span>
            </div>
            <div className="text-[10px] text-text-secondary mb-2">84 claims analyzing</div>
            <div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ background: 'var(--glass-border)' }}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-blue-purple"
                initial={{ width: '0%' }}
                animate={{ width: '84%' }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[9px] text-text-muted">Processing</span>
              <span className="text-[9px] text-accent-blue font-semibold">84%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom items */}
      <div className="px-2 py-2 space-y-0.5" style={{ borderTop: '1px solid var(--border-section)' }}>
        {BOTTOM_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className="nav-btn w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-text-secondary transition-all duration-150"
            style={{ border: '1px solid transparent' }}
          >
            <item.icon style={{ width: 18, height: 18 }} className="flex-shrink-0 text-text-muted" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-sm font-medium whitespace-nowrap flex-1 text-left"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            {!collapsed && item.badge && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-risk-high/20 text-risk-high">
                {item.badge}
              </span>
            )}
          </button>
        ))}

        {/* User pill */}
        <div className="flex items-center gap-3 px-2.5 py-2.5 mt-1">
          <div className="relative flex-shrink-0">
            <div className="w-7 h-7 rounded-full bg-gradient-blue-purple flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-white" />
            </div>
            <div
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-status-live border-2"
              style={{ borderColor: 'var(--glass-strong-bg)' }}
            />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="overflow-hidden"
              >
                <div className="text-xs font-semibold text-text-primary whitespace-nowrap">Investigator</div>
                <div className="text-[10px] text-text-muted whitespace-nowrap">fraud@guardai.ke</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  )
}
