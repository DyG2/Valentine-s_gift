'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import FloatingHearts from './FloatingHearts'

interface GamePageProps {
  onAccept: () => void
}

export default function GamePage({ onAccept }: GamePageProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [yesButtonScale, setYesButtonScale] = useState(1)
  const [noAttempts, setNoAttempts] = useState(0)

  const handleNoHover = () => {
    // Générer une nouvelle position aléatoire
    const maxX = window.innerWidth - 200
    const maxY = window.innerHeight - 100
    
    const newX = Math.random() * maxX - maxX / 2
    const newY = Math.random() * maxY - maxY / 2

    setNoButtonPosition({ x: newX, y: newY })
    
    // Agrandir le bouton "Oui" à chaque tentative
    setYesButtonScale(prev => Math.min(prev + 0.2, 2.5))
    setNoAttempts(prev => prev + 1)
  }

  const encouragingMessages = [
    "Tu es sûr(e) ? 🥺",
    "Réfléchis bien... 💭",
    "Allez, dis oui ! 💕",
    "S'il te plaît ? 🙏",
    "Je sais que tu veux dire oui ! 😊",
    "Le bouton OUI est tellement mieux ! ✨",
    "Juste un petit OUI ? 🥹",
  ]

  const currentMessage = noAttempts > 0 
    ? encouragingMessages[Math.min(noAttempts - 1, encouragingMessages.length - 1)]
    : "Veux-tu être ma Valentine ? 💖"

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-valentine-light via-pink-100 to-valentine-pink overflow-hidden">
      <FloatingHearts />
      
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-8xl mb-4">💖</h1>
        </motion.div>

        <motion.h2
          key={currentMessage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-valentine-dark mb-12 px-4"
        >
          {currentMessage}
        </motion.h2>

        <div className="relative flex flex-col sm:flex-row gap-6 items-center justify-center min-h-[120px]">
          {/* Bouton OUI */}
          <motion.button
            animate={{ scale: yesButtonScale }}
            whileHover={{ scale: yesButtonScale * 1.1 }}
            whileTap={{ scale: yesButtonScale * 0.95 }}
            onClick={onAccept}
            className="bg-valentine-red text-white px-12 py-5 rounded-full text-2xl md:text-3xl font-bold shadow-2xl hover:bg-valentine-dark transition-colors duration-300 z-20"
          >
            Oui ! 💕
          </motion.button>

          {/* Bouton NON - Impossible à cliquer */}
          <motion.button
            animate={noButtonPosition}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            onClick={(e) => {
              e.preventDefault()
              handleNoHover()
            }}
            className="bg-gray-400 text-white px-12 py-5 rounded-full text-2xl md:text-3xl font-bold shadow-2xl cursor-pointer"
            style={{ 
              position: noAttempts > 0 ? 'absolute' : 'relative',
              opacity: noAttempts > 5 ? 0.3 : 1,
            }}
          >
            Non 😢
          </motion.button>
        </div>

        {noAttempts > 3 && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-xl text-valentine-dark"
          >
            Tu vois bien que tu ne peux pas dire non ! 😄
          </motion.p>
        )}

        {/* Animations de cœurs supplémentaires quand on essaie de cliquer sur "Non" */}
        {noAttempts > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 0] }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <span className="text-9xl">💔</span>
          </motion.div>
        )}
      </div>
    </div>
  )
}