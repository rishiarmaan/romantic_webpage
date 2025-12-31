"use client"

import { useState, useEffect } from "react"

export default function RomanticPage() {
  const [activeSection, setActiveSection] = useState("home")
  const [isPlaying, setIsPlaying] = useState(false)
  const [loveLevel, setLoveLevel] = useState(50)
  const [gameStep, setGameStep] = useState(0)
  const [score, setScore] = useState(0)
  const [quizStep, setQuizStep] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  useEffect(() => {
    // Generate floating hearts
    const interval = setInterval(() => {
      createHeart()
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const createHeart = () => {
    const heart = document.createElement("div")
    heart.innerHTML = "💖"
    heart.className = "heart-particle"
    heart.style.left = Math.random() * 100 + "%"
    heart.style.fontSize = Math.random() * 20 + 15 + "px"

    const particles = document.querySelector(".particles")
    if (particles) {
      particles.appendChild(heart)
      setTimeout(() => heart.remove(), 4000)
    }
  }

  const getLoveMessage = (value: number) => {
    if (value < 20) return "Just getting started... 💕"
    if (value < 40) return "Growing stronger! 🌸"
    if (value < 60) return "Deeply in love! 💗"
    if (value < 80) return "Absolutely adore you! 🥰"
    return "Love you to infinity! 💖✨"
  }

  const gameScenarios = [
    {
      question: "If we could travel anywhere together, where would you want to go?",
      choices: [
        { text: "Paris - The city of love", points: 10 },
        { text: "Tokyo - Adventure and culture", points: 10 },
        { text: "Maldives - Beach paradise", points: 10 },
      ],
    },
    {
      question: "What's your ideal date night with me?",
      choices: [
        { text: "Cozy movie night at home", points: 10 },
        { text: "Fancy dinner under the stars", points: 10 },
        { text: "Adventure in the city", points: 10 },
      ],
    },
    {
      question: "If you could describe us in one word, what would it be?",
      choices: [
        { text: "Magical ✨", points: 10 },
        { text: "Perfect 💝", points: 10 },
        { text: "Forever 💞", points: 10 },
      ],
    },
  ]

  const quizQuestions = [
    {
      question: "What makes our relationship special?",
      options: ["The laughs we share", "How we understand each other", "Every moment together", "All of the above"],
    },
    {
      question: "What's my favorite thing about you?",
      options: ["Your beautiful smile", "Your kind heart", "Your amazing personality", "Everything about you"],
    },
    {
      question: "When I think of you, I feel...",
      options: ["Happy and complete", "Grateful and blessed", "Excited and in love", "All of these emotions"],
    },
  ]

  const handleGameChoice = (points: number) => {
    setScore(score + points)
    if (gameStep < gameScenarios.length - 1) {
      setGameStep(gameStep + 1)
    }
  }

  const handleQuizAnswer = () => {
    if (selectedOption !== null) {
      setQuizAnswers([...quizAnswers, selectedOption])
      setSelectedOption(null)
      if (quizStep < quizQuestions.length - 1) {
        setQuizStep(quizStep + 1)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-50 overflow-x-hidden">
      {/* Animated Background Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Floating Particles */}
      <div className="particles" />

      {/* Music Player */}
      <div className="music-player">
        <button className="music-btn" onClick={() => setIsPlaying(!isPlaying)} aria-label="Toggle music">
          {isPlaying ? (
            <div className="music-bars">
              <div className="bar" />
              <div className="bar" />
              <div className="bar" />
            </div>
          ) : (
            <span>🎵</span>
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav>
        <ul>
          {["home", "wishes", "letter", "slider", "quiz", "game"].map((section) => (
            <li key={section}>
              <button onClick={() => setActiveSection(section)} className={activeSection === section ? "active" : ""}>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Main Container */}
      <div className="container">
        {/* Hero Section */}
        {activeSection === "home" && (
          <section className="hero active">
            <div className="hero-content">
              <div className="decorative-icons">
                <span className="icon">🎉</span>
                <span className="icon">✨</span>
                <span className="icon">💖</span>
                <span className="icon">🎊</span>
              </div>

              <h1>
                Happy New Year 2026
                <span className="script-text">My Love</span>
              </h1>

              <p>
                As we step into this <span className="highlight">new year</span> together, I want you to know that you
                are the <span className="highlight">greatest gift</span> in my life. May this year bring us{" "}
                <span className="highlight">endless joy</span>, beautiful memories, and a love that grows{" "}
                <span className="highlight">stronger</span> with each passing day.
              </p>
            </div>
          </section>
        )}

        {/* Wishes Section */}
        {activeSection === "wishes" && (
          <section className="wishes-section active">
            <h2 className="section-title">My New Year Wishes For You</h2>
            <div className="section-divider" />

            <div className="wishes-grid">
              <div className="wish-card">
                <img src="/sunrise-over-mountains-romantic.jpg" alt="New Beginnings" />
                <div className="wish-overlay" />
                <div className="wish-content">
                  <h3 className="wish-title">New Beginnings</h3>
                  <p className="wish-message">
                    May this new year bring you fresh starts, exciting opportunities, and beautiful adventures. Here's
                    to a year filled with endless possibilities and dreams coming true.
                  </p>
                </div>
              </div>

              <div className="wish-card">
                <img src="/dreamy-clouds-soft-pastel-sky.jpg" alt="Success & Growth" />
                <div className="wish-overlay" />
                <div className="wish-content">
                  <h3 className="wish-title">Success & Growth</h3>
                  <p className="wish-message">
                    May you achieve everything your heart desires this year. I'll be by your side, cheering you on
                    through every milestone and celebrating your victories.
                  </p>
                </div>
              </div>

              <div className="wish-card">
                <img src="/romantic-hearts-love-aesthetic.jpg" alt="Love & Happiness" />
                <div className="wish-overlay" />
                <div className="wish-content">
                  <h3 className="wish-title">Love & Happiness</h3>
                  <p className="wish-message">
                    May our love continue to blossom in 2026. Every moment with you is precious, and I can't wait to
                    create more beautiful memories together this year.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Letter Section */}
        {activeSection === "letter" && (
          <section className="letter-section active">
            <div className="letter-container">
              <div className="letter-header">
                <div className="letter-icon">💌</div>
                <h2>A New Year Letter From My Heart</h2>
              </div>

              <div className="letter-text">
                <p>My Dearest Love,</p>

                <p>
                  As we welcome 2026 together, I find myself reflecting on all the beautiful moments we've shared and
                  feeling incredibly grateful to have you in my life. You've made every single day brighter, and I know
                  this new year will be even more amazing with you by my side.
                </p>

                <p>
                  This year, I promise to love you more deeply, to make you laugh until your cheeks hurt, to support
                  your dreams as if they were my own, and to create countless memories that we'll cherish forever. You
                  deserve all the happiness, success, and love that this world has to offer.
                </p>

                <p>
                  Thank you for being my partner, my best friend, and the love of my life. Here's to 365 more days of
                  love, laughter, and endless adventures together. Happy New Year, my darling!
                </p>
              </div>

              <div className="letter-signature">
                <span className="signature-text">Forever Yours, Cheers to 2026!</span>
                <div className="heart-signature">💕🎉</div>
              </div>
            </div>
          </section>
        )}

        {/* Slider Section */}
        {activeSection === "slider" && (
          <section className="slider-section active">
            <h2>How Much Do I Love You?</h2>
            <p className="text-gray-600 mb-8">Move the slider to explore...</p>

            <div className="slider-container">
              <input
                type="range"
                min="0"
                max="100"
                value={loveLevel}
                onChange={(e) => setLoveLevel(Number.parseInt(e.target.value))}
              />
            </div>

            <div className="slider-value">{"💖".repeat(Math.ceil(loveLevel / 20))}</div>

            <p className="slider-message">{getLoveMessage(loveLevel)}</p>
          </section>
        )}

        {/* Quiz Section */}
        {activeSection === "quiz" && (
          <section className="quiz-section active">
            <div className="quiz-container">
              <h2 className="section-title">Love Quiz</h2>
              <div className="section-divider" />

              <div className="quiz-progress">
                <div
                  className="quiz-progress-bar"
                  style={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>

              {quizStep < quizQuestions.length ? (
                <div className="quiz-question active">
                  <h3>{quizQuestions[quizStep].question}</h3>

                  <div className="quiz-options">
                    {quizQuestions[quizStep].options.map((option, index) => (
                      <button
                        key={index}
                        className={`quiz-option ${selectedOption === index ? "selected" : ""}`}
                        onClick={() => setSelectedOption(index)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <div className="quiz-buttons">
                    <button className="btn-primary" onClick={handleQuizAnswer} disabled={selectedOption === null}>
                      {quizStep < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-3xl text-pink-600 mb-4">Quiz Complete! 💕</h3>
                  <p className="text-xl text-gray-600 mb-6">Every answer is perfect because it comes from the heart!</p>
                  <button
                    className="btn-primary"
                    onClick={() => {
                      setQuizStep(0)
                      setQuizAnswers([])
                    }}
                  >
                    Take Again
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Game Section */}
        {activeSection === "game" && (
          <section className="game-section active">
            <div className="game-container">
              <h2 className="section-title">Our Love Story Game</h2>
              <div className="section-divider" />

              {gameStep < gameScenarios.length ? (
                <div className="game-scenario active">
                  <h3>{gameScenarios[gameStep].question}</h3>

                  <div className="game-choices">
                    {gameScenarios[gameStep].choices.map((choice, index) => (
                      <button key={index} className="choice-btn" onClick={() => handleGameChoice(choice.points)}>
                        {choice.text}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-3xl text-pink-600 mb-4">Game Complete! 🎉</h3>
                  <div className="game-score">
                    Love Score: <span className="score-value">{score}</span>
                  </div>
                  <p className="text-xl text-gray-600 mt-6 mb-8">Every choice is perfect when we're together! 💕</p>
                  <button
                    className="btn-primary"
                    onClick={() => {
                      setGameStep(0)
                      setScore(0)
                    }}
                  >
                    Play Again
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      <style jsx>{`
        /* Orbs */
        .orb {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.2;
          z-index: 1;
          pointer-events: none;
        }

        .orb-1 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, #d946a6 0%, transparent 70%);
          top: 0;
          right: 0;
          animation: float1 8s ease-in-out infinite;
        }

        .orb-2 {
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, #fbbf24 0%, transparent 70%);
          bottom: 80px;
          left: 0;
          animation: float2 10s ease-in-out infinite;
        }

        .orb-3 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, #d946a6 0%, transparent 70%);
          top: 50%;
          right: 10%;
          animation: float3 12s ease-in-out infinite;
        }

        @keyframes float1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-50px, 50px); }
        }

        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(50px, -50px); }
        }

        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 30px); }
        }

        /* Particles */
        .particles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 2;
        }

        .heart-particle {
          position: absolute;
          pointer-events: none;
          opacity: 0.6;
          animation: float-up 4s ease-out forwards;
        }

        @keyframes float-up {
          to {
            transform: translateY(-400px) rotate(360deg);
            opacity: 0;
          }
        }

        /* Music Player */
        .music-player {
          position: fixed;
          bottom: 40px;
          right: 40px;
          z-index: 1000;
        }

        .music-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
          backdrop-filter: blur(20px);
          border: 2px solid rgba(255, 255, 255, 0.5);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          transition: all 0.3s ease;
          box-shadow: 0 8px 32px rgba(217, 70, 120, 0.3);
        }

        .music-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 12px 40px rgba(217, 70, 120, 0.5);
        }

        .music-bars {
          display: flex;
          gap: 4px;
          align-items: flex-end;
          height: 20px;
        }

        .bar {
          width: 4px;
          background: linear-gradient(to top, #d946a6, #ec4899);
          border-radius: 2px;
          animation: pulse-bar 0.8s ease-in-out infinite;
        }

        .bar:nth-child(2) { animation-delay: 0.2s; }
        .bar:nth-child(3) { animation-delay: 0.4s; }

        @keyframes pulse-bar {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }

        /* Navigation */
        nav {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          z-index: 999;
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }

        nav ul {
          list-style: none;
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          padding: 1.2rem 2rem;
          flex-wrap: wrap;
        }

        nav button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.95rem;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          transition: all 0.3s ease;
          font-weight: 600;
          color: #333;
        }

        nav button:hover, nav button.active {
          background: linear-gradient(135deg, #d946a6 0%, #ec4899 100%);
          color: white;
          transform: translateY(-2px);
        }

        /* Container */
        .container {
          position: relative;
          z-index: 10;
          max-width: 1400px;
          margin: 0 auto;
          padding-top: 80px;
        }

        /* Sections */
        section {
          animation: fadeIn 0.8s ease;
          padding: 40px 20px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Hero Section */
        .hero {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 60px 20px;
        }

        .hero-content {
          animation: fadeInScale 1.2s ease-out;
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(30px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .decorative-icons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-bottom: 30px;
        }

        .icon {
          font-size: 24px;
          animation: bounce 3s ease-in-out infinite;
        }

        .icon:nth-child(2) { animation-delay: 0.3s; }
        .icon:nth-child(3) { animation-delay: 0.6s; }
        .icon:nth-child(4) { animation-delay: 0.9s; }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 8vw, 5rem);
          font-weight: 900;
          color: #333;
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .script-text {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(2rem, 6vw, 4rem);
          color: #d946a6;
          font-weight: bold;
          display: block;
          margin: 15px 0;
          transform: rotate(-2deg);
        }

        .hero p {
          font-size: clamp(1rem, 2vw, 1.5rem);
          color: #666;
          max-width: 600px;
          margin: 30px auto;
          line-height: 1.8;
        }

        .highlight {
          color: #d946a6;
          font-weight: 600;
        }

        /* Wishes Section */
        .wishes-section {
          padding: 100px 20px;
        }

        .section-title {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(2.5rem, 6vw, 4rem);
          color: #d946a6;
          text-align: center;
          margin-bottom: 20px;
        }

        .section-divider {
          width: 100px;
          height: 3px;
          background: linear-gradient(to right, transparent, #fbbf24, transparent);
          margin: 20px auto 60px;
        }

        .wishes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }

        .wish-card {
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          height: 400px;
          cursor: pointer;
        }

        .wish-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s ease;
        }

        .wish-card:hover img {
          transform: scale(1.1);
        }

        .wish-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(217, 70, 120, 0.95), rgba(217, 70, 120, 0.3), transparent);
          opacity: 0.7;
          transition: opacity 0.5s ease;
        }

        .wish-card:hover .wish-overlay {
          opacity: 0.9;
        }

        .wish-content {
          position: absolute;
          inset: 0;
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          color: white;
        }

        .wish-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 15px;
          transition: transform 0.4s ease;
        }

        .wish-card:hover .wish-title {
          transform: translateY(-10px);
        }

        .wish-message {
          font-size: 0.95rem;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.5s ease;
          line-height: 1.6;
        }

        .wish-card:hover .wish-message {
          opacity: 1;
          transform: translateY(0);
        }

        /* Letter Section */
        .letter-section {
          padding: 100px 20px;
        }

        .letter-container {
          max-width: 800px;
          margin: 0 auto;
          background: linear-gradient(to bottom, #fffaf0, #fff);
          padding: 60px 40px;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(217, 70, 120, 0.15);
          border: 2px solid rgba(236, 72, 153, 0.1);
        }

        .letter-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .letter-icon {
          font-size: 40px;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .letter-container h2 {
          font-family: 'Great Vibes', cursive;
          font-size: 3rem;
          color: #d946a6;
          margin-top: 15px;
        }

        .letter-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #555;
        }

        .letter-text p {
          margin-bottom: 20px;
        }

        .letter-signature {
          text-align: center;
          margin-top: 50px;
        }

        .signature-text {
          font-family: 'Great Vibes', cursive;
          font-size: 2.5rem;
          color: #d946a6;
          display: block;
          margin-bottom: 10px;
        }

        .heart-signature {
          font-size: 2rem;
          animation: beatHeart 1.5s ease-in-out infinite;
        }

        @keyframes beatHeart {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.15); }
          50% { transform: scale(1); }
        }

        /* Slider Section */
        .slider-section {
          max-width: 600px;
          margin: 60px auto;
          background: white;
          padding: 50px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .slider-section h2 {
          font-size: 2rem;
          color: #d946a6;
          margin-bottom: 40px;
          margin-top: 0;
        }

        .slider-container {
          width: 100%;
          margin: 30px 0;
        }

        input[type="range"] {
          width: 100%;
          height: 10px;
          border-radius: 5px;
          background: linear-gradient(to right, #fce7f3, #d946a6, #ec4899);
          outline: none;
          -webkit-appearance: none;
          appearance: none;
          cursor: pointer;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d946a6, #ec4899);
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(217, 70, 120, 0.4);
          transition: all 0.3s ease;
        }

        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        input[type="range"]::-moz-range-thumb {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d946a6, #ec4899);
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(217, 70, 120, 0.4);
          border: none;
        }

        .slider-value {
          font-size: 3rem;
          color: #d946a6;
          font-weight: bold;
          margin: 20px 0;
          min-height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .slider-message {
          font-size: 1.2rem;
          color: #666;
          margin-top: 20px;
          min-height: 30px;
          font-weight: 600;
        }

        /* Quiz Section */
        .quiz-section {
          padding: 100px 20px;
        }

        .quiz-container {
          max-width: 700px;
          margin: 40px auto;
          background: white;
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .quiz-progress {
          width: 100%;
          height: 8px;
          background: #f0f0f0;
          border-radius: 10px;
          margin-bottom: 30px;
          overflow: hidden;
        }

        .quiz-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #d946a6, #ec4899);
          transition: width 0.3s ease;
        }

        .quiz-question h3 {
          font-size: 1.5rem;
          color: #d946a6;
          margin-bottom: 30px;
        }

        .quiz-options {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .quiz-option {
          padding: 15px 20px;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
          font-weight: 500;
          color: #333;
          background: white;
        }

        .quiz-option:hover {
          border-color: #d946a6;
          background: #fce7f3;
          transform: translateX(10px);
        }

        .quiz-option.selected {
          background: linear-gradient(135deg, #d946a6, #ec4899);
          color: white;
          border-color: #d946a6;
        }

        .quiz-buttons {
          display: flex;
          gap: 15px;
          margin-top: 30px;
          justify-content: center;
        }

        /* Game Section */
        .game-section {
          padding: 100px 20px;
        }

        .game-container {
          max-width: 800px;
          margin: 40px auto;
          background: white;
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .game-scenario h3 {
          font-size: 1.5rem;
          color: #d946a6;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .game-choices {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .choice-btn {
          padding: 15px 30px;
          border: 2px solid #d946a6;
          border-radius: 10px;
          background: white;
          color: #d946a6;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .choice-btn:hover {
          background: linear-gradient(135deg, #d946a6, #ec4899);
          color: white;
          transform: scale(1.05);
        }

        .game-score {
          margin-top: 30px;
          font-size: 1.3rem;
          color: #666;
        }

        .score-value {
          font-size: 2.5rem;
          color: #d946a6;
          font-weight: bold;
        }

        /* Buttons */
        .btn-primary {
          padding: 12px 30px;
          background: linear-gradient(135deg, #d946a6, #ec4899);
          color: white;
          border: none;
          border-radius: 25px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(217, 70, 120, 0.3);
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(217, 70, 120, 0.4);
        }

        .btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
