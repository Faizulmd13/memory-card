import React, { useState } from "react";
import { RESONATORS } from "../resonatorsData";
import { getNextSet } from "../utils";

const GamePage = ({ onQuit }) => {
  const [currentSet, setCurrentSet] = useState(() =>
    getNextSet([], RESONATORS),
  );
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(
    () => Number(localStorage.getItem("wuwa-high-score")) || 0,
  );

  return (
    <>
      <div className="game-page">
        <div className="header">
          <div className="scores">
            <p>Score: {score}</p>
            <p>High Score: {highScore}</p>
          </div>
          <button onClick={onQuit}>Quit</button>
        </div>
      </div>

      <div className="card-grid">
        {currentSet.map((resonator) => (
          <div key={resonator.id} className="card-placeholder" onClick={() => console.log(resonator.name)}>
            <img
              src={resonator.src}
              alt={resonator.name}
              style={{ width: "150px", cursor: "pointer"}}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default GamePage;
