import { useState, useRef } from "react";
import WelcomePage from "./pages/WelcomePage";
import GamePage from "./pages/GamePage";
import cityTheme from "./sounds/city-theme.mp3";
import "./App.css";

function App() {
  const [view, setView] = useState("welcome");
  const audioRef = useRef(new Audio(cityTheme));

  const playMusic = () => {
    const audio = audioRef.current;
    audio.loop = true;
    audio.volume = 0.1;

    audio.play();
  };

  return (
    <div className="app-container">
      {view === "welcome" ? (
        <WelcomePage
          onStart={() => {
            playMusic();
            setView("game");
          }}
        />
      ) : (
        <GamePage onQuit={() => {
          setView("welcome");
        }} />
      )}
    </div>
  );
}

export default App;