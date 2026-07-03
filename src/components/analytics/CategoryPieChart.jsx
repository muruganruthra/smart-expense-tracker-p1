import { useContext } from "react";

import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

import { GlobalContext } from "../../context/GlobalState";

const COLORS = [
  "#3498db",
  "#2ecc71",
  "#e74c3c",
  "#9b59b6",
  "#f39c12",
  "#1abc9c",
  "#34495e",
];

function CategoryPieChart() {

  const { transactions } = useContext(GlobalContext);

  const grouped = {};

  transactions
    .filter((t) => t.amount < 0)
    .forEach((t) => {

      grouped[t.category] =
        (grouped[t.category] || 0) +
        Math.abs(t.amount);

    });

  const data = Object.keys(grouped).map((key) => ({
    name: key,
    value: grouped[key],
  }));

  return (
    <div className="chart-card">

      <h3>Expense by Category</h3>

      <ResponsiveContainer width="100%" height={350}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={
                  COLORS[index % COLORS.length]
                }
              />
            ))}
          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default CategoryPieChart;