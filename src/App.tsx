import { useState, useCallback } from 'react'
import { IoChevronDownCircleOutline } from 'react-icons/io5'
import { PiDressFill, PiBowlFoodFill, PiCookieFill, PiWineFill } from 'react-icons/pi'
import './App.css'

function App() {
  const [accepted, setAccepted] = useState(false)
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 })

  const dodgeNo = useCallback(() => {
    const angle = Math.random() * Math.PI * 2
    const dist = 100
    setNoOffset(prev => {
      const x = Math.max(-150, Math.min(150, prev.x + Math.cos(angle) * dist))
      const y = Math.max(-150, Math.min(150, prev.y + Math.sin(angle) * dist))
      return { x, y }
    })
  }, [])

  if (accepted) {
    return (
      <div className="accepted-page">
        <section className="hero-section">
          <div className="card">
            <p className="accepted">💖</p>
            <img src="/us_image.JPG" alt="Us" className="us-image" />
            <p className="accepted-text">Yay!!</p>
          </div>
          <button
            className="scroll-arrow"
            onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Scroll to schedule"
          >
            <IoChevronDownCircleOutline />
          </button>
        </section>

        <section id="schedule" className="schedule">
          <h2 className="schedule-title">Our Valentine's Day</h2>

          <div className="timeline-item">
            <span className="time">4:00 PM</span>
            <div className="card timeline-card">
              <p className="item-emoji"><PiDressFill /></p>
              <h3>Get Ready</h3>
              <p className="item-detail">120 Atlantic — put on your prettiest outfit!</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="time">5:00 PM</span>
            <div className="card timeline-card">
              <p className="item-emoji"><PiBowlFoodFill /></p>
              <h3>Dinner</h3>
              <p className="item-detail">The Lunch Lady of Saigon</p>
              <p className="item-detail sub">93 Ossington Ave, Toronto</p>
              <iframe
                className="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.2!2d-79.4206!3d43.6475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b34f8a0519b43%3A0x8b1e6ed4e88b7e2a!2s93%20Ossington%20Ave%2C%20Toronto%2C%20ON!5e0!3m2!1sen!2sca!4v1700000000000"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant location"
              />
            </div>
          </div>

          <div className="timeline-item">
            <span className="time">7:00 PM</span>
            <div className="card timeline-card">
              <p className="item-emoji"><PiCookieFill /></p>
              <h3>Bake Together</h3>
              <p className="item-detail">Heart-shaped red velvet cookies</p>
              <a href="https://www.instagram.com/reel/DTgNdTpktul/?igsh=MWxraGRqdmJrMjB2eg==" target="_blank" rel="noopener noreferrer" className="item-link">
                Recipe
              </a>
            </div>
          </div>

          <div className="timeline-item">
            <span className="time">8:00 PM</span>
            <div className="card timeline-card">
              <p className="item-emoji"><PiWineFill /></p>
              <h3>Wine & The Pitt Watch Party</h3>
              <p className="item-detail">Cozy up with wine and watch our fav show!</p>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="card">
        <span className="heart">💌</span>
        <h1>Stuti Munshi</h1>
        <h1>Will you be my Valentine?</h1>
        <div className="buttons">
          <button className="yes-btn" onClick={() => setAccepted(true)}>
            Yes
          </button>
          <button
            className="no-btn"
            style={{ transform: `translate(${noOffset.x}px, ${noOffset.y}px)` }}
            onMouseEnter={dodgeNo}
          >
            No
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
