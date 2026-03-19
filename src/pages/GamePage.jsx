import React, { useState } from "react";
import { RESONATORS } from "../resonatorsData";
import { getNextSet } from "../utils";

const GamePage = ({ onQuit }) => {
  const [currentSet, setCurrentSet] = useState(() =>
    getNextSet([], RESONATORS),
  );
  const [previousSet, setPreviousSet] = useState([]);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [highScore, setHighScore] = useState(
    () => Number(localStorage.getItem("wuwa-high-score")) || 0,
  );

  const handleCardClick = (clickedResonator) => {
    const isOldCard = previousSet.some((res) => res.id === clickedResonator.id);

    if (score === 0 || !isOldCard) {
      const nextScore = score + 1;
      setScore(nextScore);

      if (nextScore > highScore) {
        setHighScore(nextScore);
        localStorage.setItem("wuwa-high-score", nextScore);
      }

      setPreviousSet(currentSet);
      setCurrentSet(getNextSet(currentSet, RESONATORS));
    } else {
      setIsGameOver(true);
    }
  };

  const resetGame = () => {
    setScore(0);
    setPreviousSet([]);
    setCurrentSet(getNextSet([], RESONATORS));
    setIsGameOver(false);
  };

  if (isGameOver) {
    return (
      <div className="game-over-container">
        <div className="game-over-screen">
          <h1 className="critical-alert">You Lose!</h1>
          <div className="result-stats">
            <div className="stat-line">
              <span>Current Score:</span>
              <span className="stat-value">{score}</span>
            </div>
            <div className="stat-line">
              <span>High Score:</span>
              <span className="stat-value gold">{highScore}</span>
            </div>
          </div>
          <div className="button-group">
            <button className="retry-btn" onClick={resetGame}>
              Retry
            </button>
            <button className="quit-btn" onClick={onQuit}>
              Return to Home
            </button>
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
        <button onClick={onQuit}>Quit</button>
      </div>

      <div className="card-grid">
        {currentSet.map((resonator) => (
          <div
            key={resonator.id}
            className="card-placeholder"
            onClick={() => handleCardClick(resonator)}
          >
            <img
              src={resonator.src}
              alt={resonator.name}
              style={{ width: "150px", cursor: "pointer" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GamePage;
