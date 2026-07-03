import { createContext, useReducer, useState } from "react";
import AppReducer from "../reducer/AppReducer";

// Load transactions from Local Storage
const savedTransactions = JSON.parse(
  localStorage.getItem("transactions")
);

const initialState = {
  transactions:
    savedTransactions && savedTransactions.length > 0
      ? savedTransactions
      : [
          {
            id: 1,
            text: "Salary",
            amount: 50000,
            category: "Income",
            date: "2026-06-30",
          },
          {
            id: 2,
            text: "Pizza",
            amount: -350,
            category: "Food",
            date: "2026-06-30",
          },
          {
            id: 3,
            text: "Petrol",
            amount: -1000,
            category: "Fuel",
            date: "2026-06-29",
          },
        ],
};

export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    AppReducer,
    initialState
  );

  const [editingTransaction, setEditingTransaction] =
    useState(null);

  function addTransaction(transaction) {
    dispatch({
      type: "ADD_TRANSACTION",
      payload: transaction,
    });
  }

  function deleteTransaction(id) {
    dispatch({
      type: "DELETE_TRANSACTION",
      payload: id,
    });
  }

  function editTransaction(transaction) {
    dispatch({
      type: "EDIT_TRANSACTION",
      payload: transaction,
    });
  }

  return (
    <GlobalContext.Provider
      value={{
        transactions: state.transactions,
        addTransaction,
        deleteTransaction,
        editTransaction,
        editingTransaction,
        setEditingTransaction,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};