import { useState } from "react";
import WelcomePage from "./pages/WelcomePage";
import GamePage from "./pages/GamePage";
import "./App.css";

function App() {
  const [view, setView] = useState("welcome");

  return (
    <div className="app-container">
      {view === "welcome" ? (
        <WelcomePage onStart={() => setView("game")} />
      ) : (
        <GamePage onQuit={() => setView("welcome")} />
      )}
    </div>
  );
}

export default App;
