'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, BarChart3, MessageCircle, ArrowRight, CheckCircle, Brain, Sun, Moon } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from '@/components/ThemeProvider'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export default function LandingPage() {
  const { theme, toggle } = useTheme()

  return (
    <div className="min-h-screen overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px]"
          style={{ background: 'radial-gradient(ellipse, var(--orb-1) 0%, transparent 65%)' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px]"
          style={{ background: 'radial-gradient(ellipse, var(--orb-2) 0%, transparent 65%)' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-blue-purple flex items-center justify-center shadow-glow-blue">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-text-primary text-lg">FraudGuard</span>
            <span className="text-text-muted text-xs ml-2">AI Platform</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass"
            style={{ border: '1px solid rgba(34,197,94,0.2)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-status-live animate-pulse" />
            <span className="text-xs font-medium text-status-live">LIVE SYSTEM</span>
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-xl glass flex items-center justify-center text-text-secondary hover:text-accent-blue transition-colors"
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-blue-purple text-white text-sm font-semibold shadow-glow-blue hover:opacity-90 transition-opacity"
          >
            Launch Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-16">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            style={{ border: '1px solid rgba(59,123,255,0.2)' }}
          >
            <Brain className="w-4 h-4 text-accent-blue" />
            <span className="text-sm text-text-secondary">Powered by Claude AI</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display font-bold text-6xl lg:text-7xl text-text-primary leading-tight mb-6"
          >
            Insurance Fraud{' '}
            <span className="shimmer-text">Outsmarted</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Enterprise-grade AI fraud detection built for East African insurance markets. Catch sophisticated schemes in real time — before they cost you millions.
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-blue-purple text-white font-semibold shadow-glow-blue hover:opacity-90 transition-all hover:scale-[1.02]"
            >
              <Zap className="w-5 h-5" />
              Start Detecting Fraud
            </Link>
            <button
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass font-semibold text-text-primary hover:border-accent-blue/40 transition-all"
              style={{ border: '1px solid var(--glass-border)' }}
            >
              View Demo <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {[
            { value: '$13.9M', label: 'Fraud Prevented', color: '#22C55E' },
            { value: '97.3%', label: 'Accuracy Rate', color: '#F59E0B' },
            { value: '84', label: 'Claims Analyzed', color: '#3B7BFF' },
            { value: '<2s', label: 'Detection Time', color: '#7C3AED' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-2xl p-5 text-center">
              <div className="font-display font-bold text-2xl mb-1" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-xs text-text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Browser mockup */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="rounded-2xl overflow-hidden glass-strong shadow-glass-lg">
            {/* Browser chrome */}
            <div className="px-5 py-3 flex items-center gap-3" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-section)' }}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex-1 rounded-lg px-4 py-1.5 text-xs text-text-muted font-mono"
                style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-section)' }}>
                fraudguard.ai/dashboard
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}>
                <div className="w-1.5 h-1.5 rounded-full bg-status-live animate-pulse" />
                <span className="text-xs text-status-live font-medium">LIVE</span>
              </div>
            </div>

            {/* Mini dashboard */}
            <div className="p-6" style={{ background: 'var(--bg-primary)' }}>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Claims', value: '84', color: '#FF3B3B' },
                  { label: 'Savings', value: '$13.9M', color: '#22C55E' },
                  { label: 'Active', value: '23', color: '#3B7BFF' },
                  { label: 'Accuracy', value: '97.3%', color: '#F59E0B' },
                ].map((card) => (
                  <div key={card.label} className="glass-card rounded-xl p-3">
                    <div className="font-bold text-sm" style={{ color: card.color }}>{card.value}</div>
                    <div className="text-xs text-text-muted mt-0.5">{card.label}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 glass-card rounded-xl p-4 h-28 flex flex-col justify-between">
                  <div className="text-xs text-text-muted">Fraud Detection Trend</div>
                  <div className="flex items-end gap-1 h-16">
                    {[40, 55, 65, 72, 79, 84].map((v, i) => (
                      <div key={i} className="flex-1 rounded-sm bg-gradient-blue-purple opacity-70"
                        style={{ height: `${(v / 84) * 100}%` }} />
                    ))}
                  </div>
                </div>
                <div className="glass-card rounded-xl p-4 h-28 flex flex-col justify-between">
                  <div className="text-xs text-text-muted">Risk Distribution</div>
                  <div className="space-y-1.5">
                    {[
                      { label: 'Critical', pct: 23, color: '#FF3B3B' },
                      { label: 'High', pct: 35, color: '#F97316' },
                      { label: 'Medium', pct: 28, color: '#EAB308' },
                    ].map((r) => (
                      <div key={r.label} className="flex items-center gap-2">
                        <div className="text-[9px] text-text-muted w-8">{r.label}</div>
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--glass-border)' }}>
                          <div className="h-full rounded-full" style={{ width: `${r.pct}%`, backgroundColor: r.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-20">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display font-bold text-4xl text-text-primary mb-4">
            Everything you need to fight fraud
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            A complete investigation platform powered by frontier AI, built for the modern insurance team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Brain, title: 'AI Detection', desc: 'Claude AI analyzes claims in seconds, surfacing fraud patterns invisible to the human eye.', color: '#3B7BFF', bg: 'rgba(59,123,255,0.08)' },
            { icon: BarChart3, title: 'Analytics', desc: 'Real-time dashboards tracking fraud trends, savings, and risk distribution across your portfolio.', color: '#7C3AED', bg: 'rgba(124,58,237,0.08)' },
            { icon: Shield, title: 'Risk Scoring', desc: 'Every claim scored 0-100 with color-coded risk levels and detailed flag breakdowns.', color: '#FF3B3B', bg: 'rgba(255,59,59,0.08)' },
            { icon: MessageCircle, title: 'AI Assistant', desc: 'Ask fraud questions in plain language via WhatsApp-style chat. Get expert answers instantly.', color: '#25D366', bg: 'rgba(37,211,102,0.08)' },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              className="glass-card rounded-2xl p-6 relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -2 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${feature.bg} 0%, transparent 70%)`, transform: 'translate(40%, -40%)' }} />
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: feature.bg, border: `1px solid ${feature.color}22` }}>
                <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
              </div>
              <h3 className="font-display font-semibold text-text-primary text-lg mb-2">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-8 max-w-7xl mx-auto flex items-center justify-between"
        style={{ borderTop: '1px solid var(--border-section)' }}>
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-accent-blue" />
          <span className="text-text-muted text-sm">© 2024 FraudGuard AI. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <CheckCircle className="w-3.5 h-3.5 text-status-live" />
          <span>All systems operational</span>
        </div>
      </footer>
    </div>
  )
}
