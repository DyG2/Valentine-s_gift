'use client'

import { motion } from 'framer-motion'
import Confetti from './Confetti'
import Image from 'next/image'

export default function FinalPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-valentine-rose via-valentine-pink to-valentine-light overflow-hidden">
      <Confetti />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12">
        {/* Animation d'entrée avec cœur géant */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ 
            duration: 1,
            times: [0, 0.6, 1],
            type: 'spring',
            stiffness: 200,
          }}
          className="text-center mb-8"
        >
          <h1 className="text-8xl md:text-9xl mb-4">💖</h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg"
          >
            Yaaaaay ! 🎉
          </motion.h2>
        </motion.div>

        {/* Photo avec animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            {/* Placeholder image - l'utilisateur peut remplacer par sa propre photo */}
            <div className="absolute inset-0 bg-gradient-to-br from-valentine-rose to-valentine-pink flex items-center justify-center">
              <div className="text-center p-8">
                <p className="text-9xl mb-4">📸</p>
                <p className="text-white text-xl font-semibold">
                  Mets ta photo ici !
                </p>
                <p className="text-white/80 text-sm mt-2">
                  (public/images/photo.jpg)
                </p>
              </div>
            </div>
            {/* Décommenter et remplacer par votre vraie image */}
            { <Image 
              src="/images/photo.jpg" 
              alt="Notre photo" 
              fill
              className="object-cover"
              priority
            /> }
          </div>
        </motion.div>

        {/* Message romantique */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="text-center bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <p className="text-2xl md:text-3xl text-valentine-dark font-semibold leading-relaxed mb-6">
            Depuis que tu es entrée dans ma vie, chaque jour est plus beau ,Je t'aime ma Carinah💖. De la part de Baloo
          </p>
          <p className="text-xl md:text-2xl text-valentine-dark leading-relaxed">
            Veux-tu continuer cette histoire avec moi ? 🌹
          </p>
        </motion.div>

        {/* Cœurs pulsants en bas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="mt-12 flex justify-center gap-6"
        >
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              animate={{ 
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.2,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="text-5xl md:text-6xl"
            >
              ❤️
            </motion.span>
          ))}
        </motion.div>

        {/* Message final animé */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 4,
            delay: 3,
            times: [0, 0.2, 0.8, 1],
            repeat: Infinity,
            repeatDelay: 2,
          }}
          className="text-center mt-8 text-xl md:text-2xl text-white font-bold drop-shadow-lg"
        >
          Je t'aime 💕
        </motion.p>
      </div>
    </div>
  )
}