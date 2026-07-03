import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalState";

import { calculateExpense } from "../../utils/analytics";

function BudgetProgress() {
  const { transactions } = useContext(GlobalContext);

  const budget = 50000;

  const spent = calculateExpense(transactions);

  const percentage = Math.min(
    (spent / budget) * 100,
    100
  );

  return (
    <div className="chart-card">
      <h3>Monthly Budget</h3>

      <p>
        ₹{spent.toLocaleString()} /
        ₹{budget.toLocaleString()}
      </p>

      <div className="progress">
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
          }}
        ></div>
      </div>
    </div>
  );
}

export default BudgetProgress;