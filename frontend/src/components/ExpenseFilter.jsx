import { SlidersHorizontal } from "lucide-react";

export default function ExpenseFilter({ value, onChange }) {
  return (
    <label className="filter-control">
      <SlidersHorizontal size={16} />
      <span className="sr-only">Filter by category</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="All">All categories</option>
        <option value="Food">Food</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Other">Other</option>
      </select>
    </label>
  );
}
