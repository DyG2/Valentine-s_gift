import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        valentine: {
          pink: '#FFB6C1',
          rose: '#FF69B4',
          red: '#FF1744',
          light: '#FFF0F5',
          dark: '#C71585',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.8' },
        },
        fall: {
          '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
        confetti: {
          '0%': { transform: 'translateY(-100vh) rotate(0deg) scale(1)' },
          '100%': { transform: 'translateY(100vh) rotate(720deg) scale(0.5)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        pulse: 'pulse 2s ease-in-out infinite',
        fall: 'fall 8s linear infinite',
        confetti: 'confetti 5s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;