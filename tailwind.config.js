/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        campus: {
          bg: '#F8F7F2',             // Premium warm off-white background
          card: '#FFFFFF',           // White rounded cards
          primary: '#3563F6',        // Electric blue primary
          'primary-hover': '#2448E6',
          'primary-light': '#EEF3FF',
          secondary: '#E8EDFF',
          mint: {
            DEFAULT: '#10B981',      // Mint-green status indicators
            light: '#E6F9F0',
            dark: '#059669',
            ring: '#A7F3D0',
          },
          text: '#191C21',           // Clean modern typography
          muted: '#667085',          // Subtle secondary text
          border: '#EAE7DD',         // Subtle warm borders
          warning: '#F59E0B',
          'warning-light': '#FEF3C7',
          error: '#EF4444',
          'error-light': '#FEE2E2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'card': '20px',
        'card-lg': '24px',
        'card-sm': '14px',
      },
      boxShadow: {
        'subtle': '0 2px 8px rgba(25, 28, 33, 0.04)',
        'card': '0 8px 24px rgba(25, 28, 33, 0.05)',
        'elevated': '0 12px 32px rgba(53, 99, 246, 0.08)',
        'primary-glow': '0 4px 16px rgba(53, 99, 246, 0.25)',
      }
    },
  },
  plugins: [],
}
