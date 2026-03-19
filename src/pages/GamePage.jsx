import React, { useState, useEffect } from "react";
import { RESONATORS, CARD_BACK } from "../resonatorsData";
import { getNextSet } from "../utils";

const GamePage = ({ onQuit }) => {
  const [currentSet, setCurrentSet] = useState(() => getNextSet([], RESONATORS));
  const [previousSet, setPreviousSet] = useState([]);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [highScore, setHighScore] = useState(
    () => Number(localStorage.getItem("wuwa-high-score")) || 0
  );

  useEffect(() => {
    if (isGameOver || isFlipping) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isGameOver, isFlipping]);

  const handleCardClick = (clickedResonator) => {
    if (isFlipping) return;

    const isOldCard = previousSet.some((res) => res.id === clickedResonator.id);

    if (score === 0 || !isOldCard) {
      setIsFlipping(true);

      setTimeout(() => {
        const nextScore = score + 1;
        setScore(nextScore);

        if (nextScore > highScore) {
          setHighScore(nextScore);
          localStorage.setItem("wuwa-high-score", nextScore);
        }

        setPreviousSet(currentSet);
        setCurrentSet(getNextSet(currentSet, RESONATORS));
        setTimeLeft(10);

        setTimeout(() => {
          setIsFlipping(false);
        }, 200);
      }, 600);
    } else {
      setIsGameOver(true);
    }
  };

  const resetGame = () => {
    setScore(0);
    setPreviousSet([]);
    setCurrentSet(getNextSet([], RESONATORS));
    setIsGameOver(false);
    setIsFlipping(false);
    setTimeLeft(10);
  };

  if (isGameOver) {
    return (
      <div className="game-over-container">
        <div className="game-over-screen">
          <h1 className="critical-alert">Simulation Terminated</h1>
          <div className="result-stats">
            <div className="stat-line">
              <span>Current Resonance:</span>
              <span className="stat-value">{score}</span>
            </div>
            <div className="stat-line">
              <span>Max Synchronization:</span>
              <span className="stat-value gold">{highScore}</span>
            </div>
          </div>
          <div className="button-group">
            <button className="retry-btn" onClick={resetGame}>Re-Sync</button>
            <button className="quit-btn" onClick={onQuit}>Return to City</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="game-page">
      <div className="header">
        <div className="scores">
          <p>Score: {score}</p>
          <p>High Score: {highScore}</p>
        </div>

        <div className={`timer-container ${timeLeft <= 3 ? "critical" : ""}`}>
          <span className="timer-label">Resonance Stability</span>
          <span className="timer-value">{timeLeft}s</span>
        </div>

        <button onClick={onQuit}>Quit</button>
      </div>

      <div className="card-grid">
        {currentSet.map((resonator) => (
          <div
            key={resonator.id}
            className={`card-container ${isFlipping ? "flipped" : ""}`}
            onClick={() => handleCardClick(resonator)}
          >
            <div className="card-inner">
              <div className="card-front">
                <img src={resonator.src} alt={resonator.name} />
              </div>
              <div className="card-back">
                <img src={CARD_BACK} alt="Card Back" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GamePage;