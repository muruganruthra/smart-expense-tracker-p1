import { useState, useEffect } from "react";

function FilterBar({ onSearch, onCategory }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    onSearch(search);
  }, [search]);

  useEffect(() => {
    onCategory(category);
  }, [category]);

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search transaction..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>All</option>
        <option>Income</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Fuel</option>
        <option>Entertainment</option>
        <option>Medical</option>
        <option>Education</option>
        <option>Others</option>
      </select>
    </div>
  );
}

export default FilterBar;