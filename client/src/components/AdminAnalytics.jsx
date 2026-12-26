
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import "./AdminAnalytics.css";

const COLORS = [
  "#2563eb",
  "#f59e0b",
  "#8b5cf6",
  "#16a34a",
  "#ef4444",
  "#64748b"
];

function AdminAnalytics({ issues = [] }) {
  const statusData = [
    { name: "Submitted", value: issues.filter(i => i.status === "Submitted").length },
    { name: "Under Review", value: issues.filter(i => i.status === "Under Review").length },
    { name: "Assigned", value: issues.filter(i => i.status === "Assigned").length },
    { name: "In Progress", value: issues.filter(i => i.status === "In Progress").length },
    { name: "Resolved", value: issues.filter(i => i.status === "Resolved").length },
    { name: "Rejected", value: issues.filter(i => i.status === "Rejected").length }
  ].filter(item => item.value > 0);

  const categoryData = Object.entries(
    issues.reduce((acc, issue) => {
      const category = issue.category || "Other";
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  return (
    <section className="admin-analytics">
      <div className="analytics-heading">
        <h2>Issue Analytics</h2>
        <p>Visual overview of reported campus issues.</p>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Issues by Status</h3>

          {statusData.length === 0 ? (
            <p className="analytics-empty">No issue data available.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {statusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="analytics-card">
          <h3>Issues by Category</h3>

          {categoryData.length === 0 ? (
            <p className="analytics-empty">No issue data available.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="value"
                  fill="#2563eb"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminAnalytics;
