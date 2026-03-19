import React from "react";

const WelcomePage = ({ onStart }) => {
  return (
    <div className="welcome-page">
      <h1>"Wuthering Waves: Resonance Memory"</h1>
      <div className="rules-card">
        <h2>"How to Play"</h2>
        <ul>
            <li>4 cards will be displayed.</li>
            <li>Every turn, the cards will flip and <strong>"one"</strong> resonator will be replaced.</li>
            <li>Your goal: Click the <strong>"new"</strong> resonator that wasn't there before!</li>
            <li>Clicking a resonator from the previous set ends the game.</li>
        </ul>
        <button className="start-btn" onClick={onStart}>Start</button>
      </div>
    </div>
  );
};

export default WelcomePage;