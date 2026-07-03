import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalState";

import {
  calculateIncome,
  calculateExpense,
  calculateBalance,
} from "../../utils/analytics";

function SummaryCards() {
  const { transactions } = useContext(GlobalContext);

  const income = calculateIncome(transactions);
  const expense = calculateExpense(transactions);
  const balance = calculateBalance(transactions);

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <h4>Total Balance</h4>
        <h2>₹{balance.toLocaleString("en-IN")}</h2>
      </div>

      <div className="summary-card">
        <h4>Total Income</h4>
        <h2>₹{income.toLocaleString("en-IN")}</h2>
      </div>

      <div className="summary-card">
        <h4>Total Expense</h4>
        <h2>₹{expense.toLocaleString("en-IN")}</h2>
      </div>

      <div className="summary-card">
        <h4>Transactions</h4>
        <h2>{transactions.length}</h2>
      </div>
    </div>
  );
}

export default SummaryCards;