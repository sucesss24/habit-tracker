import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function ProgressChart({ habits }) {
  const today = new Date();

  // last 7 days
  const past7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    return d.toISOString().split("T")[0];
  }).reverse();

  // prepare data
  const data = past7Days.map((date) => {
    let count = 0;
    habits.forEach((habit) => {
      if (habit.dates[date]) count++;
    });
    return { date: date.slice(5), completed: count };
  });

  return (
    <div style={{ width: "100%", height: 250, marginTop: "20px" }}>
      <h2>📊 Weekly Progress</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="completed" fill="#4caf50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProgressChart;
