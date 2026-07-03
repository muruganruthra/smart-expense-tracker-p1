import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalState";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  Tooltip,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import { getMonthlyExpenses } from "../../utils/analytics";

function MonthlyExpenseChart() {
  const { transactions } = useContext(GlobalContext);

  const data = getMonthlyExpenses(transactions);

  return (
    <div className="chart-card">
      <h3>Monthly Expense Trend</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="expense"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyExpenseChart;