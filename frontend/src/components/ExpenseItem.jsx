import { CalendarDays, Pencil, Trash2 } from "lucide-react";

const categoryClass = {
  Food: "category-food",
  Bills: "category-bills",
  Entertainment: "category-entertainment",
  Other: "category-other"
};

const money = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 2
}).format(Number(value));

export default function ExpenseItem({ expense, onEdit, onDelete }) {
  return (
    <article className="expense-row">
      <div className={`category-mark ${categoryClass[expense.category] || "category-other"}`}>
        {expense.category === "Food" ? "F" : expense.category === "Bills" ? "B" : expense.category === "Entertainment" ? "E" : "O"}
      </div>
      <div className="expense-description">
        <strong>{expense.title}</strong>
        <span>{expense.note || expense.category}</span>
      </div>
      <span className={`category-pill ${categoryClass[expense.category] || "category-other"}`}>{expense.category}</span>
      <div className="expense-date"><CalendarDays size={14} />{new Date(expense.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</div>
      <strong className="expense-amount">{money(expense.amount)}</strong>
      <div className="row-actions">
        <button className="icon-button" aria-label={`Edit ${expense.title}`} onClick={() => onEdit(expense)}><Pencil size={16} /></button>
        <button className="icon-button danger" aria-label={`Delete ${expense.title}`} onClick={() => onDelete(expense)}><Trash2 size={16} /></button>
      </div>
    </article>
  );
}
