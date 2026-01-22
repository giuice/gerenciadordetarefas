module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0d1117',
        surface: '#161b22',
        surfaceAlt: '#21262d',
        border: '#30363d',
        muted: '#8b949e',
        accent: '#4a9eff',
        accentStrong: '#00d4ff',
        success: '#3fb950',
        danger: '#f85149'
      },
      boxShadow: {
        focus: '0 0 0 3px rgba(74, 158, 255, 0.35)'
      }
    }
  },
  plugins: []
};