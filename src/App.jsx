import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import IceCreamCarousel from './components/IceCreamCarousel'
import './App.css'

// Color mapping for each cup - extracted from the cup images
const cupColors = {
  brown: '#D4A574', // Warm golden-brown from Swedish Cookie Dough
  green: '#A8D5BA', // Mint green
  orange: '#FFB88C', // Peach-orange
  pink: '#FFB6C1', // Light pink/strawberry
  yellow: '#FFE5B4', // Creamy yellow/vanilla
}

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const cupNames = ['brown', 'green', 'orange', 'pink', 'yellow']
  const currentCup = cupNames[currentIndex]
  const currentColor = cupColors[currentCup]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cupNames.length)
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + cupNames.length) % cupNames.length)
  }

  const handleDotClick = (index) => {
    setCurrentIndex(index)
  }

  return (
    <motion.div
      className="app"
      animate={{
        backgroundColor: currentColor,
      }}
      transition={{
        duration: 0.8,
        ease: 'easeInOut',
      }}
    >
      <div className="app-container">
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">DELICIOUS ICE CREAM</h1>
            <p className="hero-description">
              Experience the perfect blend of flavor and quality. 
              Our Swedish-style light ice cream is crafted with care 
              for your enjoyment.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">ORDER NOW</button>
              <button className="btn btn-secondary">VIEW MENU</button>
            </div>
          </div>
        </div>

        <div className="carousel-section">
          <IceCreamCarousel
            currentIndex={currentIndex}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onDotClick={handleDotClick}
            cupNames={cupNames}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default App
