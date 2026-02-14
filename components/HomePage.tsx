'use client'

import { motion } from 'framer-motion'
import FloatingHearts from './FloatingHearts'

interface HomePageProps {
  onStart: () => void
}

export default function HomePage({ onStart }: HomePageProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-valentine-light via-valentine-pink to-valentine-rose overflow-hidden">
      <FloatingHearts />
      
      <div className="relative z-10 text-center px-4 max-w-2xl">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: 'spring', 
            stiffness: 260, 
            damping: 20,
            duration: 1 
          }}
          className="mb-8"
        >
          <h1 className="text-7xl md:text-9xl mb-4 animate-pulse">💖</h1>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-valentine-dark mb-6"
        >
          Joyeuse Saint-Valentin !
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-xl md:text-2xl text-valentine-dark mb-12"
        >
          J&apos;ai une question <span className="text-red-600 font-bold">très spéciale</span> pour toi... 💕
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-valentine-red text-white px-12 py-4 rounded-full text-xl md:text-2xl font-bold shadow-2xl hover:bg-valentine-dark transition-colors duration-300"
        >
          Découvrir 💌
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-12 flex justify-center gap-4"
        >
          <motion.span
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'loop',
            }}
            className="text-5xl"
          >
            🌹
          </motion.span>
          <motion.span
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              delay: 0.3,
              repeat: Infinity,
              repeatType: 'loop',
            }}
            className="text-5xl"
          >
            💝
          </motion.span>
          <motion.span
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              delay: 0.6,
              repeat: Infinity,
              repeatType: 'loop',
            }}
            className="text-5xl"
          >
            🌹
          </motion.span>
        </motion.div>
      </div>
    </div>
  )
}