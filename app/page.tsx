'use client'

import { useState, useEffect } from 'react'
import CoverSlide from './slides/CoverSlide'
import ProblemSlide from './slides/ProblemSlide'
import ConceptSlide from './slides/ConceptSlide'
import ExperienceSlide from './slides/ExperienceSlide'
import HardwareSlide from './slides/HardwareSlide'
import IntentionSlide from './slides/IntentionSlide'

const slides = [
  CoverSlide,
  IntentionSlide,
  ExperienceSlide,
  ConceptSlide,
  HardwareSlide,
  ProblemSlide,
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const CurrentSlideComponent = slides[currentSlide]

  return (
    <div className="relative w-screen h-screen bg-[#f5f1e8]">
      <CurrentSlideComponent />

      {/* Navigation dots */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-50">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-[#5a5040] w-6'
                : 'bg-[#c4b8a8] hover:bg-[#8a7a6a]'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="fixed bottom-8 right-8 text-[#8a7a6a] text-xs font-light z-50">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Instructions */}
      <div className="fixed top-8 right-8 text-[#8a7a6a] text-xs font-light z-50">
        ← → 또는 Space: 슬라이드 이동
      </div>
    </div>
  )
}
