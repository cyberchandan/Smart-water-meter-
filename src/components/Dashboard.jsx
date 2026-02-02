import "./Dashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

/* Water usage data */
const data = [
  { month: "Jan", usage: 4200 },
  { month: "Feb", usage: 3900 },
  { month: "Mar", usage: 4500 },
  { month: "Apr", usage: 5200 },
  { month: "May", usage: 5800 },
  { month: "Jun", usage: 6100 },
  { month: "Jul", usage: 5600 },
  { month: "Aug", usage: 4800 },
  { month: "Sep", usage: 4300 },
  { month: "Oct", usage: 3900 },
  { month: "Nov", usage: 3600 },
  { month: "Dec", usage: 4000 },
];

/* Water quality data */
const waterQualityData = [
  { name: "pH", value: 7.2 },
  { name: "Turbidity", value: 4 },
  { name: "TDS", value: 180 },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Dashboard Overview</h2>

      {/* USER CARD */}
      <div className="user-card">
  <div className="user-header">
    <img
      src="/default-profile.png"
      alt="profile"
      className="user-avatar"
    />

    <div>
      <h3>chandan kr. M S/O vishwanath mukhiya</h3>
      <p className="status-line">
  High Consumer Category –
  <span className="status active">
    <span className="status-dot"></span>
    Active
  </span>
</p>

    </div>
  </div>

  <div className="badges">
    <span>Meter 76759416</span>
    <span>Smart Meter Enabled</span>
  </div>
</div>


      {/* GRID */}
      <div className="dashboard-grid">
        {/* WATER USAGE CHART */}
        <div className="card large">
          <h4>Water Usage per Month</h4>
          <p className="sub">Monthly consumption trends in liters</p>

          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="usage"
                  stroke="#1a73e8"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="right-column">
          {/* LOCATION */}
          <div className="card">
            <h4>Meter Location</h4>
            <p><b>Area:</b> Sector 12</p>
            <p><b>City:</b> New Delhi</p>
            <p><b>Coordinates:</b> 28.6139° N, 77.2090° E</p>

            <div className="map-embed">
  <iframe
    title="Meter Location"
    src="https://www.google.com/maps?q=28.6139,77.2090&z=15&output=embed"
    width="100%"
    height="200"
    style={{ border: 0, borderRadius: "10px" }}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

          </div>

          {/* WATER QUALITY */}
          <div className="card">
            <h4>Water Quality</h4>

            <div className="quality-chart">
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={waterQualityData}>
                  <XAxis dataKey="name" />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    fill="#34a853"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="quality-info">
              <p><b>pH Level:</b> 7.2</p>
              <p><b>Turbidity:</b> Low</p>
              <p><b>TDS:</b> 180 ppm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
