import React, { useState, useEffect } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import ProgressChart from "./components/ProgressChart";
import IntroPage from "./components/IntroPage"; // ✅ import
import "./styles.css";

function App() {
  const [habits, setHabits] = useState([]);
  const [showIntro, setShowIntro] = useState(true); // ✅ intro page state

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("habits"));
    if (saved) setHabits(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (name) => {
    const newHabit = {
      id: Date.now(),
      name,
      dates: {},
      streak: 0,
    };
    setHabits([...habits, newHabit]);
  };

  const toggleHabit = (id, date) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id === id) {
          const updatedDates = { ...habit.dates, [date]: !habit.dates[date] };
          const streak = calculateStreak(updatedDates);
          return { ...habit, dates: updatedDates, streak };
        }
        return habit;
      })
    );
  };

  const calculateStreak = (dates) => {
    let streak = 0;
    const today = new Date();
    for (let i = 0; ; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      if (dates[dateStr]) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  // ✅ If intro page is active, show it
  if (showIntro) {
    return <IntroPage onStart={() => setShowIntro(false)} />;
  }

  return (
    <div className="app">

    
      <h1>🔥 Habit Tracker</h1>
      <HabitForm addHabit={addHabit} />
      <HabitList habits={habits} toggleHabit={toggleHabit} />
      <ProgressChart habits={habits} />
    </div>
  );
}

export default App;
