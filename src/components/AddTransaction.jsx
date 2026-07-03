import {
  useContext,
  useEffect,
  useState,
} from "react";

import { GlobalContext } from "../context/GlobalState";

function AddTransaction() {

  const {
    addTransaction,
    editTransaction,
    editingTransaction,
    setEditingTransaction,
  } = useContext(GlobalContext);

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Income");

  useEffect(() => {

    if (editingTransaction) {

      setText(editingTransaction.text);

      setAmount(editingTransaction.amount);

      setCategory(editingTransaction.category);

    }

  }, [editingTransaction]);

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!text || amount === "") {
      alert("Please fill all fields");
      return;
    }

    if (editingTransaction) {

      editTransaction({
        ...editingTransaction,
        text,
        amount: Number(amount),
        category,
      });

      setEditingTransaction(null);

    } else {

      addTransaction({
        id: Date.now(),
        text,
        amount: Number(amount),
        category,
        date: new Date()
          .toISOString()
          .split("T")[0],
      });

    }

    setText("");

    setAmount("");

    setCategory("Income");
  };

  return (
    <div className="form-card">

      <h2>

        {editingTransaction
          ? "Edit Transaction"
          : "Add Transaction"}

      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >

          <option value="Income">
            Income
          </option>

          <option value="Food">
            Food
          </option>

          <option value="Travel">
            Travel
          </option>

          <option value="Shopping">
            Shopping
          </option>

          <option value="Bills">
            Bills
          </option>

          <option value="Fuel">
            Fuel
          </option>

          <option value="Entertainment">
            Entertainment
          </option>

          <option value="Medical">
            Medical
          </option>

          <option value="Education">
            Education
          </option>

          <option value="Others">
            Others
          </option>

        </select>

        <button type="submit">

          {editingTransaction
            ? "Update Transaction"
            : "Add Transaction"}

        </button>

      </form>

    </div>
  );
}

export default AddTransaction;