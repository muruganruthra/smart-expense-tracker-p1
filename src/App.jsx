import { useContext, useEffect } from "react";

import "./App.css";

import Header from "./components/Header";
import Balance from "./components/Balance";
import IncomeExpense from "./components/IncomeExpense";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Dashboard from "./components/analytics/Dashboard";

import { GlobalContext } from "./context/GlobalState";

function App() {
  const { transactions } = useContext(GlobalContext);

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  return (
    <div className="container">
      <Header />

      <Balance />

      <IncomeExpense />

      <AddTransaction />

      <Dashboard />

      <TransactionList />
    </div>
  );
}

export default App;