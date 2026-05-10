/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        'bg-tertiary': 'var(--bg-tertiary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        'accent-blue': '#3B7BFF',
        'accent-blue-dark': '#2563EB',
        'accent-purple': '#7C3AED',
        'accent-cyan': '#06B6D4',
        'risk-critical': '#FF3B3B',
        'risk-high': '#F97316',
        'risk-medium': '#EAB308',
        'risk-low': '#22C55E',
        'wa-green': '#25D366',
        'wa-dark-green': '#128C7E',
        'wa-header': '#09221b',
        'status-live': '#22C55E',
      },
      backgroundImage: {
        'mesh-blue': 'radial-gradient(ellipse at top right, rgba(59, 123, 255, 0.12) 0%, transparent 70%)',
        'mesh-fraud': 'radial-gradient(ellipse at bottom left, rgba(255, 59, 59, 0.08) 0%, transparent 70%)',
        'gradient-blue-purple': 'linear-gradient(135deg, #3B7BFF 0%, #7C3AED 100%)',
        'gradient-green': 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
        'gradient-red': 'linear-gradient(135deg, #FF3B3B 0%, #DC2626 100%)',
        'gradient-amber': 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      },
      boxShadow: {
        glass: '0 4px 24px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glass-lg': '0 8px 40px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glow-blue': '0 0 24px rgba(59, 123, 255, 0.35)',
        'glow-red': '0 0 24px rgba(255, 59, 59, 0.35)',
        'glow-green': '0 0 24px rgba(34, 197, 94, 0.35)',
        'glow-orange': '0 0 24px rgba(249, 115, 22, 0.3)',
        'glow-amber': '0 0 24px rgba(234, 179, 8, 0.3)',
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out forwards',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        scan: 'scan 2s linear infinite',
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'bounce-dot': 'bounce-dot 0.8s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        'bounce-dot': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}
