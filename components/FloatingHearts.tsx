'use client'

import { motion } from 'framer-motion'

export default function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 3,
    size: 20 + Math.random() * 30,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-valentine-rose opacity-30"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
          }}
          initial={{ y: '100vh', rotate: 0 }}
          animate={{
            y: '-100vh',
            rotate: 360,
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  )
}