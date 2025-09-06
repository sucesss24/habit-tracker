import React from "react";
import HabitCard from "./HabitCard";

function HabitList({ habits, toggleHabit }) {
  if (habits.length === 0) {
    return <p>No habits yet. Add one above!</p>;
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} toggleHabit={toggleHabit} />
      ))}
    </div>
  );
}

export default HabitList;
