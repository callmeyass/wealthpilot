/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        wp: {
          bg:      '#0F172A',
          sidebar: '#070E1C',
          card:    '#1A2540',
          card2:   '#0E1929',
          border:  '#243350',
          primary: '#22C55E',
          accent:  '#38BDF8',
          muted:   '#7A90A8',
          dim:     '#3D5470',
          danger:  '#F87171',
          warn:    '#FBBF24',
          purple:  '#A78BFA',
          orange:  '#FB923C',
          pink:    '#F472B6',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        badge: '20px',
      },
    },
  },
  plugins: [],
}
