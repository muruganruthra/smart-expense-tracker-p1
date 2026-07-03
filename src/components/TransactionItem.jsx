import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

function TransactionItem({ transaction }) {
  const {
    deleteTransaction,
    setEditingTransaction,
  } = useContext(GlobalContext);

  return (
    <li
      className={
        transaction.amount > 0
          ? "transaction income-card"
          : "transaction expense-card"
      }
    >
      <div>

        <h3>{transaction.text}</h3>

        <small>

          {transaction.category}

          <br />

          {transaction.date}

        </small>

      </div>

      <div>

        <h3>

          {transaction.amount.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
          })}

        </h3>

        <button
          onClick={() =>
            setEditingTransaction(transaction)
          }
        >
          Edit
        </button>

        <button
          onClick={() =>
            deleteTransaction(transaction.id)
          }
        >
          Delete
        </button>

      </div>
    </li>
  );
}

export default TransactionItem;