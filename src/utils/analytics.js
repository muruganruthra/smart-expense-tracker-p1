export const calculateIncome = (transactions) => {
  return transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateExpense = (transactions) => {
  return Math.abs(
    transactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );
};

export const calculateBalance = (transactions) => {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
};

export const groupByCategory = (transactions) => {
  const grouped = {};

  transactions
    .filter((t) => t.amount < 0)
    .forEach((t) => {
      grouped[t.category] =
        (grouped[t.category] || 0) + Math.abs(t.amount);
    });

  return Object.keys(grouped).map((key) => ({
    name: key,
    value: grouped[key],
  }));
};

export const getTopCategories = (transactions) => {
  return groupByCategory(transactions)
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
};

export const getMonthlyExpenses = (transactions) => {
  const months = {};

  transactions
    .filter((t) => t.amount < 0)
    .forEach((t) => {
      const month = new Date(t.date).toLocaleString("default", {
        month: "short",
      });

      months[month] =
        (months[month] || 0) + Math.abs(t.amount);
    });

  return Object.keys(months).map((key) => ({
    month: key,
    expense: months[key],
  }));
};

export const calculateAverageExpense = (transactions) => {
  const expenses = transactions.filter((t) => t.amount < 0);

  if (expenses.length === 0) return 0;

  return (
    calculateExpense(transactions) / expenses.length
  );
};