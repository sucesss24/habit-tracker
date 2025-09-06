import React from "react";

export default function IntroPage({ onStart }) {
  const quotes = [
    "Small progress is still progress 💪",
    "Believe you can and you're halfway there 🌟",
    "Don't watch the clock; do what it does. Keep going ⏰",
    "Success is the sum of small efforts repeated daily 🚀",
    "You are stronger than you think 💥",
    "Every day is a new opportunity to grow 🌱",
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="intro-page"

      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        color: "white",
        textAlign: "center",
        padding: "20px",
        background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("/background.jpeg") no-repeat center center`,
        backgroundSize: "cover",
      }}>
      <h1>🔥 Welcome to Habit Tracker 🔥</h1>
      <p className="intro-quote">{randomQuote}</p>
      <button className="start-btn" onClick={onStart}>
        Get Started
      </button>
    </div>
  );
}
