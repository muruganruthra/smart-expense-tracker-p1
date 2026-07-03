import SummaryCards from "./SummaryCards";
import IncomeExpenseChart from "./IncomeExpenseChart";
import CategoryPieChart from "./CategoryPieChart";
import MonthlyExpenseChart from "./MonthlyExpenseChart";
import TopCategories from "./TopCategories";
import BudgetProgress from "./BudgetProgress";

function Dashboard() {
  return (
    <div className="analytics">
      <h2>Analytics Dashboard</h2>

      <SummaryCards />

      <IncomeExpenseChart />

      <CategoryPieChart />

      <MonthlyExpenseChart />

      <BudgetProgress />

      <TopCategories />
    </div>
  );
}

export default Dashboard;