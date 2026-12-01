import { ReceiptText } from "lucide-react";
import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (!expenses.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><ReceiptText size={26} /></div>
        <h3>No expenses here yet</h3>
        <p>Add your first expense or choose another category filter.</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <ExpenseItem key={expense._id} expense={expense} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
