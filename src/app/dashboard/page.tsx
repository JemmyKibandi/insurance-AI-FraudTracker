'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'
import StatsRow from '@/components/StatsRow'
import ClaimsTable from '@/components/ClaimsTable'
import AnalyticsView from '@/components/AnalyticsView'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import { FraudTrendChart, RiskDistributionChart, SavingsChart, FraudIndicatorsPanel } from '@/components/Charts'

type View = 'dashboard' | 'claims' | 'analytics' | 'risk-engine' | 'ai-assistant' | 'alerts' | 'settings'

function DashboardView() {
  return (
    <div className="space-y-5">
      <StatsRow />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <FraudTrendChart />
        <RiskDistributionChart />
      </div>
      <ClaimsTable />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SavingsChart />
        <FraudIndicatorsPanel />
      </div>
    </div>
  )
}

function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center">
      <div className="text-text-muted text-sm">
        <span className="font-semibold text-text-secondary">{title}</span> view coming soon
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [activeView, setActiveView] = useState<View>('dashboard')

  return (
    <div className="ambient-orbs flex h-screen bg-bg-primary overflow-hidden">
      <Sidebar activeView={activeView} onViewChange={(v) => setActiveView(v as View)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar activeView={activeView} />

        <main className="flex-1 overflow-y-auto p-5 relative z-10">
          <AnimatePresence mode="wait">
            {activeView === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <DashboardView />
              </motion.div>
            )}

            {activeView === 'claims' && (
              <motion.div
                key="claims"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <ClaimsTable />
              </motion.div>
            )}

            {activeView === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <AnalyticsView />
              </motion.div>
            )}

            {(activeView === 'risk-engine' || activeView === 'ai-assistant' || activeView === 'alerts' || activeView === 'settings') && (
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <PlaceholderView title={
                  activeView === 'risk-engine' ? 'Risk Engine'
                  : activeView === 'ai-assistant' ? 'AI Assistant'
                  : activeView === 'alerts' ? 'Alerts'
                  : 'Settings'
                } />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <WhatsAppWidget />
    </div>
  )
}
