// MotivationalQuote.js
import React, { useState, useEffect } from "react";

export default function MotivationalQuote() {
  const quotes = [
    "Small progress is still progress 💪",
    "Believe you can and you're halfway there 🌟",
    "Don't watch the clock; do what it does. Keep going ⏰",
    "Success is the sum of small efforts repeated daily 🚀",
    "You are stronger than you think 💥",
    "Every day is a new opportunity to grow 🌱",
  ];

  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, []);

  return (
    <div
      style={{
        padding: "15px",
        marginBottom: "20px",
        textAlign: "center",
        fontSize: "18px",
        fontWeight: "bold",
        backgroundColor: "#f0f4f8",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      {quote}
    </div>
  );
}
