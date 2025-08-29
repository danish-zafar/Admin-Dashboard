import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "USA", value: 10000 },
  { name: "UK", value: 7500 },
  { name: "Canada", value: 5300 },
  { name: "Germany", value: 4200 },
  { name: "Australia", value: 3900 },
];

const COLORS = ["#4e5cfe", "#2196f3", "#ff9800", "#e91e63", "#00c853"];

const SalesByCountry = () => {
  return (
    <div className="section">
      <h2>Top Countries by Sales</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesByCountry;
