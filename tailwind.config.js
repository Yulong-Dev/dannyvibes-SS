/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fire: {
          50:  '#fff8f0',
          100: '#ffedcc',
          200: '#ffd580',
          300: '#ffbb33',
          400: '#ff9900',
          500: '#e67700',
          600: '#c45e00',
          700: '#a04500',
          800: '#7d3200',
          900: '#5c2200',
        },
        chili: {
          400: '#ff4433',
          500: '#e02b1a',
          600: '#c01a0a',
          700: '#9a0f05',
        },
        dark: {
          900: '#0f0700',
          800: '#1a0e02',
          700: '#2a1a06',
          600: '#3d2810',
          500: '#5c3d1e',
        },
        cream: '#fff8ec',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        heading: ['"Fredoka One"', 'cursive'],
        body:    ['"Nunito"', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.5s ease-out forwards',
        'float':      'float 3s ease-in-out infinite',
        'sizzle':     'sizzle 0.3s ease-in-out infinite alternate',
        'spin-slow':  'spin 8s linear infinite',
        'bounce-sm':  'bounceSm 1s ease-in-out infinite',
        'pulse-warm': 'pulseWarm 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity:'0', transform:'translateY(30px)' }, '100%': { opacity:'1', transform:'translateY(0)' } },
        fadeIn:    { '0%': { opacity:'0' }, '100%': { opacity:'1' } },
        float:     { '0%,100%': { transform:'translateY(0)' }, '50%': { transform:'translateY(-12px)' } },
        sizzle:    { '0%': { transform:'rotate(-1deg) scale(1.01)' }, '100%': { transform:'rotate(1deg) scale(0.99)' } },
        bounceSm:  { '0%,100%': { transform:'translateY(0)' }, '50%': { transform:'translateY(-6px)' } },
        pulseWarm: { '0%,100%': { boxShadow:'0 0 0 0 rgba(255,153,0,0.4)' }, '50%': { boxShadow:'0 0 0 12px rgba(255,153,0,0)' } },
      },
      backgroundImage: {
        'fire-gradient':   'linear-gradient(135deg, #e67700 0%, #ff4433 100%)',
        'dark-gradient':   'linear-gradient(180deg, #0f0700 0%, #2a1a06 100%)',
        'heat-radial':     'radial-gradient(ellipse at center, #3d2810 0%, #0f0700 70%)',
      },
      boxShadow: {
        'fire':   '0 4px 24px rgba(230,119,0,0.4)',
        'fire-lg':'0 8px 40px rgba(230,119,0,0.5)',
        'chili':  '0 4px 20px rgba(224,43,26,0.4)',
        'card':   '0 2px 16px rgba(0,0,0,0.4)',
        'card-lg':'0 8px 32px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
