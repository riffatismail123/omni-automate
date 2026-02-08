"use client";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { time: "10:00", tasks: 5, errors: 1 },
  { time: "11:00", tasks: 8, errors: 2 },
  { time: "12:00", tasks: 12, errors: 1 },
  { time: "13:00", tasks: 15, errors: 0 },
  { time: "14:00", tasks: 18, errors: 3 },
  { time: "15:00", tasks: 22, errors: 2 },
];

export default function MetricsChart() {
  return (
    <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg">
      <h2 className="text-xl font-bold text-white mb-4">AI Service Metrics</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
          <XAxis dataKey="time" stroke="white" />
          <YAxis stroke="white" />
          <Tooltip contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "none" }} />
          <Line type="monotone" dataKey="tasks" stroke="#00ffff" strokeWidth={3} />
          <Line type="monotone" dataKey="errors" stroke="#ff6b6b" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
