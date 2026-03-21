# ✦ Wuthering Waves: Resonance Memory ✦

A high-stakes tactical memory challenge built with **React**, inspired by the UI and atmosphere of *Wuthering Waves*. Test your synchronization levels by identifying the single new resonance signal in an ever-shifting simulation.

---

## 🕹️ Simulation Overview

In this module, the terminal displays a set of 4 cards. Your mission is to track the signals across rounds:
* **The First Round:** Initialize the link by selecting any card.
* **Subsequent Rounds:** The set is shuffled. Three cards return from the previous set, and **one card is replaced** with a new resonator.
* **The Goal:** Identify and click the **one new card** that was not present in the immediate previous set.
* **Termination:** Clicking a card that appeared in the previous set, or letting the **Resonance Stability (Timer)** hit zero, will terminate the simulation.

### 🖥️ Interface Modules
The neural-link consists of three primary interfaces (viewable in the `/public` directory):

1.  **[Welcome Screen](./public/Welcome_screen.png):** Review protocols and initialize audio synchronization.
2.  **[Game Screen](./public/Game_screen.png):** The active resonance chamber with 3D flipping cards and real-time stability tracking.
3.  **[End Screen](./public/End_screen.png):** Terminal result page displaying Resonance Score and Max Synchronization levels.

---

## 🛠️ Technical Manifest

### Core Technologies
* **React.js:** Functional components using `useState`, `useEffect`, and `useRef`.
* **CSS3:** Advanced 3D transforms for card flipping, Glassmorphism UI, and Mobile-first media queries.
* **Vite:** Lightning-fast frontend build tool.

### Key Features
* **Dynamic Set Logic:** Custom utility handles the "1-New-3-Old" set generation every round.
* **3D Flip Animation:** Cards rotate $180^\circ$ to show Abby (Card Back) while the resonance data swaps.
* **Stability Timer:** A 10-second countdown per round to simulate high-pressure combat analysis.
* **Persistent Synchronization:** High scores are cached via `localStorage`.

---

## 📂 Project Structure

As shown in the development terminal:
```text
memory-card/
├── public/           # Static assets (PNG Screenshots)
├── src/
│   ├── assets/       # Global images and background.webp
│   ├── components/   # Card.jsx (Handling 3D logic)
│   ├── pages/        # GamePage.jsx and WelcomePage.jsx
│   ├── sounds/       # Jinzhou City Theme audio
│   ├── App.css       # Unified Wuthering Waves thematic styling
│   ├── App.jsx       # Main view controller
│   ├── resonatorsData.js # Character data manifest
│   └── utils.js      # Set generation and shuffle algorithms