import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalState";

import { getTopCategories } from "../../utils/analytics";

function TopCategories() {
  const { transactions } = useContext(GlobalContext);

  const categories = getTopCategories(transactions);

  return (
    <div className="chart-card">
      <h3>Top Spending Categories</h3>

      <ul>
        {categories.map((item) => (
          <li
            key={item.name}
            className="top-category"
          >
            <span>{item.name}</span>

            <strong>
              ₹{item.value.toLocaleString("en-IN")}
            </strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TopCategories;