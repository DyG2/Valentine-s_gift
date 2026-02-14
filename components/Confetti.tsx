'use client'

import { motion } from 'framer-motion'

export default function Confetti() {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
    emoji: ['❤️', '💖', '💕', '💗', '💓', '💝', '🌹', '🌸', '✨', '⭐'][Math.floor(Math.random() * 10)],
    rotation: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute text-2xl"
          style={{
            left: piece.left,
            top: '-10%',
          }}
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{
            y: '110vh',
            rotate: piece.rotation * 4,
            opacity: [1, 1, 0.5, 0],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {piece.emoji}
        </motion.div>
      ))}
    </div>
  )
}