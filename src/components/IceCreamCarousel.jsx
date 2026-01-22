import { useState } from 'react'
import { motion } from 'framer-motion'
import './IceCreamCarousel.css'

const IceCreamCarousel = ({ currentIndex, onNext, onPrevious, cupNames, onDotClick }) => {
  const swipeConfidenceThreshold = 10000
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity
  }

  const [direction, setDirection] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection(1)
    onNext()
    setTimeout(() => setIsAnimating(false), 600)
  }

  const handlePrevious = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection(-1)
    onPrevious()
    setTimeout(() => setIsAnimating(false), 600)
  }

  // Calculate indices for previous, current, and next cups
  const getCupIndex = (offset) => {
    const index = currentIndex + offset
    if (index < 0) return cupNames.length + index
    if (index >= cupNames.length) return index - cupNames.length
    return index
  }

  const prevIndex = getCupIndex(-1)
  const nextIndex = getCupIndex(1)

  return (
    <div className="carousel-container">
      <div className="carousel-wrapper">
        {/* Previous Cup (Left) */}
        <motion.div
          key={`prev-${prevIndex}`}
          className="cup-item cup-item-prev"
          layout
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 0.6, x: 0 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            opacity: { duration: 0.4 },
          }}
        >
          <img
            src={`/images/${cupNames[prevIndex]}.png`}
            alt={`${cupNames[prevIndex]} ice cream`}
            className="cup-image"
          />
        </motion.div>

        {/* Current Cup (Center) */}
        <motion.div
          key={`current-${currentIndex}`}
          className="cup-item cup-item-current"
          layout
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x)

            if (swipe < -swipeConfidenceThreshold) {
              handleNext()
            } else if (swipe > swipeConfidenceThreshold) {
              handlePrevious()
            }
          }}
        >
          <img
            src={`/images/${cupNames[currentIndex]}.png`}
            alt={`${cupNames[currentIndex]} ice cream`}
            className="cup-image"
          />
        </motion.div>

        {/* Next Cup (Right) */}
        <motion.div
          key={`next-${nextIndex}`}
          className="cup-item cup-item-next"
          layout
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.6, x: 0 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            opacity: { duration: 0.4 },
          }}
        >
          <img
            src={`/images/${cupNames[nextIndex]}.png`}
            alt={`${cupNames[nextIndex]} ice cream`}
            className="cup-image"
          />
        </motion.div>

        {/* Navigation Arrows */}
        <button
          className="carousel-nav carousel-nav-left"
          onClick={handlePrevious}
          disabled={isAnimating}
          aria-label="Previous cup"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          className="carousel-nav carousel-nav-right"
          onClick={handleNext}
          disabled={isAnimating}
          aria-label="Next cup"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="carousel-dots">
        {cupNames.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => {
              if (index !== currentIndex && !isAnimating) {
                setDirection(index > currentIndex ? 1 : -1)
                setIsAnimating(true)
                if (onDotClick) {
                  onDotClick(index)
                }
                setTimeout(() => setIsAnimating(false), 600)
              }
            }}
            aria-label={`Go to cup ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default IceCreamCarousel
