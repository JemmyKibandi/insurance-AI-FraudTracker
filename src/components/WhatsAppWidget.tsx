'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Phone, Video, MoreVertical, Send, CheckCheck } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'ai'
  text: string
  timestamp: string
}

const QUICK_PROMPTS = [
  'What are the top fraud red flags?',
  'How do I spot staged accidents?',
  'Explain medical billing fraud',
  'What risk score warrants investigation?',
]

function timestamp() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'ai',
  text: "Hello! I'm FraudGuard AI, your intelligent insurance fraud detection assistant powered by Claude. I can help you:\n\n• Analyze suspicious claim patterns\n• Identify behavioral fraud indicators\n• Assess risk across claim types\n• Provide investigation guidance\n\nHow can I assist you today?",
  timestamp: timestamp(),
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 justify-start">
      <div
        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white"
        style={{ background: 'linear-gradient(135deg, #3B7BFF, #7C3AED)' }}
      >
        AI
      </div>
      <div
        className="px-4 py-3 rounded-2xl rounded-bl-sm max-w-[200px]"
        style={{ background: 'var(--wa-msg-ai-bg)', border: '1px solid var(--wa-msg-ai-border)' }}
      >
        <div className="flex gap-1.5 items-center h-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-wa-green"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function AiMessage({ msg }: { msg: Message }) {
  return (
    <div className="flex items-end gap-2 justify-start">
      <div
        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white"
        style={{ background: 'linear-gradient(135deg, #3B7BFF, #7C3AED)' }}
      >
        AI
      </div>
      <div className="flex flex-col gap-0.5 max-w-[260px]">
        <div
          className="px-4 py-2.5 rounded-2xl rounded-bl-sm text-sm leading-relaxed"
          style={{
            background: 'var(--wa-msg-ai-bg)',
            color: 'var(--wa-msg-ai-text)',
            border: '1px solid var(--wa-msg-ai-border)',
          }}
        >
          {msg.text.split('\n').map((line, i, arr) => (
            <span key={i}>
              {line}
              {i < arr.length - 1 && <br />}
            </span>
          ))}
        </div>
        <span className="text-[10px] ml-1" style={{ color: 'var(--wa-msg-ai-text)', opacity: 0.5 }}>
          {msg.timestamp}
        </span>
      </div>
    </div>
  )
}

function UserMessage({ msg }: { msg: Message }) {
  return (
    <div className="flex flex-col items-end gap-0.5">
      <div
        className="px-4 py-2.5 rounded-2xl rounded-br-sm text-sm text-white leading-relaxed max-w-[260px]"
        style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
      >
        {msg.text}
      </div>
      <div className="flex items-center gap-1 mr-1">
        <span className="text-[10px]" style={{ color: 'var(--wa-msg-ai-text)', opacity: 0.5 }}>{msg.timestamp}</span>
        <CheckCheck className="w-3 h-3 text-accent-blue" />
      </div>
    </div>
  )
}

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [badgeCount, setBadgeCount] = useState(1)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: text.trim(), timestamp: timestamp() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claim: text.trim(), mode: 'whatsapp' }),
      })
      const data = await res.json()
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: res.ok ? data.analysis : 'Sorry, I encountered an error. Please check your API configuration.',
        timestamp: timestamp(),
      }
      setMessages((prev) => [...prev, aiMsg])
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'ai', text: 'Connection error. Please try again.', timestamp: timestamp() },
      ])
    } finally {
      setIsTyping(false)
    }
  }

  const handleOpen = () => {
    setIsOpen(true)
    setBadgeCount(0)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const showQuickPrompts = messages.length === 1

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 22, stiffness: 260 }}
            className="rounded-2xl overflow-hidden shadow-glass-lg flex flex-col"
            style={{
              width: 360,
              height: 520,
              background: '#0B1D16',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {/* WA Header — always dark green (WhatsApp brand) */}
            <div
              className="px-4 py-3 flex items-center gap-3 flex-shrink-0"
              style={{ background: '#09221b', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="relative">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #3B7BFF, #7C3AED)' }}
                >
                  AI
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-wa-green border-2" style={{ borderColor: '#09221b' }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white">FraudGuard AI</div>
                <div className="text-[11px] text-wa-green">Online — powered by Claude</div>
              </div>
              <div className="flex items-center gap-2 text-white/40">
                <button className="hover:text-white transition-colors"><Phone className="w-4 h-4" /></button>
                <button className="hover:text-white transition-colors"><Video className="w-4 h-4" /></button>
                <button className="hover:text-white transition-colors"><MoreVertical className="w-4 h-4" /></button>
                <button onClick={() => setIsOpen(false)} className="hover:text-white transition-colors ml-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat area */}
            <div
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
              style={{
                background: '#0F2318',
                backgroundImage: `radial-gradient(circle at 1px 1px, var(--wa-chat-pattern) 1px, transparent 0)`,
                backgroundSize: '24px 24px',
              }}
            >
              {messages.map((msg) =>
                msg.role === 'ai' ? <AiMessage key={msg.id} msg={msg} /> : <UserMessage key={msg.id} msg={msg} />
              )}
              {isTyping && <TypingIndicator />}

              {showQuickPrompts && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => sendMessage(prompt)}
                      className="text-[11px] px-2.5 py-1 rounded-full border transition-colors hover:bg-wa-green/20"
                      style={{ background: 'rgba(37,211,102,0.08)', borderColor: 'rgba(37,211,102,0.25)', color: '#25D366' }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
              className="px-3 py-3 flex items-center gap-2 flex-shrink-0"
              style={{ background: '#09221b', borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about fraud patterns..."
                className="flex-1 rounded-full px-4 py-2 text-sm placeholder:text-white/30 focus:outline-none text-white/80"
                style={{ background: 'var(--wa-input-bg)', border: '1px solid var(--wa-input-border)' }}
                disabled={isTyping}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
                style={{ background: '#25D366' }}
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <button
        onClick={handleOpen}
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-glow-green transition-all hover:scale-110 active:scale-95"
        style={{ background: '#25D366' }}
      >
        <MessageCircle className="w-6 h-6 text-white" />
        {badgeCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-risk-critical text-white text-[10px] font-bold flex items-center justify-center"
          >
            {badgeCount}
          </motion.div>
        )}
      </button>
    </div>
  )
}
