import React from "react";
import CalendarView from "./CalendarView";

function HabitCard({ habit, toggleHabit }) {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="habit-card">
      <h2>{habit.name}</h2>
      <p>🔥 Current Streak: {habit.streak} days</p>
      <button onClick={() => toggleHabit(habit.id, today)}>
        {habit.dates[today] ? "✅ Done" : "Mark Done"}
      </button>
      <CalendarView habit={habit} />
    </div>
  );
}

export default HabitCard;
