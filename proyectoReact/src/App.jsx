import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [score, setScore] = useState(0)
  const [moleIndex, setMoleIndex] = useState(null)
  const [timeLeft, setTimeLeft] = useState(30)
  const [isPlaying, setIsPlaying] = useState(false)

  const gameEnded = useRef(false) // evita dobles llamadas a endGame

  useEffect(() => {
    let moleInterval, timerInterval

    if (isPlaying) {
      gameEnded.current = false

      // Generar topo aleatorio cada 800ms
      moleInterval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * 9)
        setMoleIndex(randomIndex)
      }, 800)

      // Contador de tiempo
      timerInterval = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            endGame(score)
            return 0
          }
          return t - 1
        })
      }, 1000)
    }

    return () => {
      clearInterval(moleInterval)
      clearInterval(timerInterval)
    }
  }, [isPlaying, score])

  const handleHit = (index) => {
    if (index === moleIndex && isPlaying) {
      setScore((prev) => prev + 1)
      setMoleIndex(null)
    }
  }

  const startGame = () => {
    setScore(0)
    setTimeLeft(30)
    setIsPlaying(true)
  }

  const stopGame = () => {
    endGame(score)
  }

  const endGame = (finalScore) => {
    if (gameEnded.current) return
    gameEnded.current = true

    setIsPlaying(false)
    setMoleIndex(null)

    let message = ""
    if (finalScore <= 5) {
      message = "Muy lento 😅"
    } else if (finalScore <= 15) {
      message = "Bien hecho 👏"
    } else {
      message = "¡Reflejos increíbles! 🚀"
    }

    alert(`⏱️ Fin del juego!\nPuntuación: ${finalScore}\nCalificación: ${message}`)
  }

  return (
    <div className="game-container">
      <h1>🐹 Whack-a-Mole</h1>
      <p>Puntuación: {score}</p>
      <p>Tiempo restante: {timeLeft}s</p>
      
      <div className="buttons">
        <button
          onClick={startGame}
          onTouchStart={startGame}
          disabled={isPlaying}
        >
          {isPlaying ? "Jugando..." : "Iniciar Juego"}
        </button>
        <button
          onClick={stopGame}
          onTouchStart={stopGame}
          disabled={!isPlaying}
        >
          Detener Juego
        </button>
      </div>

      <div className="grid">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className={`hole ${moleIndex === i ? "mole" : ""}`}
            onClick={() => handleHit(i)}
            onTouchStart={() => handleHit(i)}
          ></div>
        ))}
      </div>
    </div>
  )
}

export default App
