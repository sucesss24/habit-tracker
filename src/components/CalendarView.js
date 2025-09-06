import React from "react";

function CalendarView({ habit }) {
  const today = new Date();
  const past7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    return d.toISOString().split("T")[0];
  }).reverse();

  return (
    <div className="calendar">
      {past7Days.map((date) => (
        <div
          key={date}
          className={`day ${habit.dates[date] ? "done" : "missed"}`}
        >
          {date.slice(5)}
        </div>
      ))}
    </div>
  );
}

export default CalendarView;
