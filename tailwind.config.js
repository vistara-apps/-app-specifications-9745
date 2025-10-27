/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(240, 10%, 3.9%)',
        surface: 'hsl(240, 10%, 8%)',
        primary: 'hsl(252, 78%, 60%)',
        secondary: 'hsl(228, 53%, 46%)',
        accent: 'hsl(148, 61%, 45%)',
        success: 'hsl(160, 70%, 40%)',
        warning: 'hsl(45, 100%, 50%)',
        error: 'hsl(0, 84%, 60%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240,10%,3.9%,0.12)',
        'popover': '0 16px 48px hsla(240,10%,3.9%,0.16)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}