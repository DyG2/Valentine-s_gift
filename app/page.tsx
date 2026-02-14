'use client'

import { useState } from 'react'
import HomePage from '@/components/HomePage'
import GamePage from '@/components/GamePage'
import FinalPage from '@/components/FinalPage'

export default function Page() {
  const [currentPage, setCurrentPage] = useState<'home' | 'game' | 'final'>('home')

  return (
    <main className="min-h-screen">
      {currentPage === 'home' && <HomePage onStart={() => setCurrentPage('game')} />}
      {currentPage === 'game' && <GamePage onAccept={() => setCurrentPage('final')} />}
      {currentPage === 'final' && <FinalPage />}
    </main>
  )
}