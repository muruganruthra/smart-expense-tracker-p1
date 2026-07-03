import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

function IncomeExpense() {

  const { transactions } = useContext(GlobalContext);

  const income = transactions
    .filter((item) => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((item) => item.amount < 0)
    .reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="income-expense">

      <div className="income">

        <h3>Income</h3>

        <p>₹{income}</p>

      </div>

      <div className="expense">

        <h3>Expense</h3>

        <p>₹{Math.abs(expense)}</p>

      </div>

    </div>
  );
}

export default IncomeExpense;