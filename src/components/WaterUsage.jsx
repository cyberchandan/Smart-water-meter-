import { useState } from "react";
import "./WaterUsage.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* WEEKLY DATA */
const weeklyData = [
  { label: "Mon", value: 3200 },
  { label: "Tue", value: 2800 },
  { label: "Wed", value: 3500 },
  { label: "Thu", value: 4200 },
  { label: "Fri", value: 4600 },
  { label: "Sat", value: 4000 },
  { label: "Sun", value: 3800 },
];

/* MONTHLY DATA */
const monthlyData = [
  { label: "Jan", value: 4200 },
  { label: "Feb", value: 3900 },
  { label: "Mar", value: 4500 },
  { label: "Apr", value: 5200 },
  { label: "May", value: 5800 },
  { label: "Jun", value: 6100 },
  { label: "Jul", value: 5600 },
  { label: "Aug", value: 4800 },
  { label: "Sep", value: 4300 },
  { label: "Oct", value: 3900 },
  { label: "Nov", value: 3600 },
  { label: "Dec", value: 4000 },
];

export default function WaterUsage() {
  const [view, setView] = useState("weekly");

  const chartData = view === "weekly" ? weeklyData : monthlyData;

  return (
    <div className="water-usage">
      <h2>Water Usage Analytics</h2>
      <p className="subtitle">
        Track your water consumption and identify patterns
      </p>

      {/* STAT CARDS */}
      <div className="stats-grid">
        <div className="stat-card highlight">
          <span>Total Usage</span>
          <h3>59,200 L</h3>
        </div>

        <div className="stat-card">
          <span>Average Daily</span>
          <h3>4,933 L</h3>
        </div>

        <div className="stat-card">
          <span>Total Cost</span>
          <h3>₹5,920.00</h3>
        </div>

        <div className="stat-card">
          <span>Trend</span>
          <h3 className="positive">+4.7%</h3>
        </div>
      </div>

      {/* CHART */}
      <div className="chart-card">
        <div className="chart-header">
          <h3>Consumption Overview</h3>

          <div className="toggle">
            <button
              className={view === "weekly" ? "active" : ""}
              onClick={() => setView("weekly")}
            >
              Weekly
            </button>
            <button
              className={view === "monthly" ? "active" : ""}
              onClick={() => setView("monthly")}
            >
              Monthly
            </button>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          {/* 👇 KEY FIX — DO NOT REMOVE */}
          <BarChart data={chartData} key={view}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="value"
              fill="#4f8df7"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
