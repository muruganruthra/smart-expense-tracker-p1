import { useContext, useMemo, useState } from "react";

import { GlobalContext } from "../context/GlobalState";

import TransactionItem from "./TransactionItem";
import FilterBar from "./FilterBar";

function TransactionList() {
  const { transactions } = useContext(GlobalContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((item) => {
        const matchesSearch = item.text
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesCategory =
          category === "All" ||
          item.category === category;

        return matchesSearch && matchesCategory;
      })
      .sort(
        (a, b) =>
          new Date(b.date) - new Date(a.date)
      );
  }, [transactions, search, category]);

  return (
    <div className="history">

      <h2>Transaction History</h2>

      <FilterBar
        onSearch={setSearch}
        onCategory={setCategory}
      />

      {filteredTransactions.length === 0 ? (
        <p className="empty">
          No transactions found.
        </p>
      ) : (
        <ul>
          {filteredTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;