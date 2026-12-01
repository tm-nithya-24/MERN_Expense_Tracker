import { useEffect, useState } from "react";
import { CalendarDays, IndianRupee, Plus, Save, X } from "lucide-react";

const emptyForm = {
  title: "",
  amount: "",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
  note: ""
};

export default function ExpenseForm({ editingExpense, onSubmit, onCancel, busy }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: new Date(editingExpense.date).toISOString().slice(0, 10),
        note: editingExpense.note || ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingExpense]);

  const change = (event) => setForm((current) => ({
    ...current,
    [event.target.name]: event.target.value
  }));

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
  };

  return (
    <form className="expense-form" onSubmit={submit}>
      <div className="form-grid">
        <label className="field field-wide">
          <span>What did you spend on?</span>
          <input name="title" value={form.title} onChange={change} placeholder="e.g. Weekend groceries" maxLength="80" required />
        </label>

        <label className="field">
          <span>Amount</span>
          <div className="input-icon">
            <IndianRupee size={17} />
            <input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} placeholder="0.00" required />
          </div>
        </label>

        <label className="field">
          <span>Category</span>
          <select name="category" value={form.category} onChange={change}>
            <option>Food</option>
            <option>Bills</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </label>

        <label className="field">
          <span>Date</span>
          <div className="input-icon">
            <CalendarDays size={17} />
            <input name="date" type="date" value={form.date} onChange={change} required />
          </div>
        </label>

        <label className="field">
          <span>Note <em>Optional</em></span>
          <input name="note" value={form.note} onChange={change} placeholder="Add a little detail..." maxLength="240" />
        </label>
      </div>

      <div className="form-actions">
        {editingExpense && <button type="button" className="button button-ghost" onClick={onCancel}><X size={16} /> Cancel</button>}
        <button type="submit" className="button button-primary" disabled={busy}>
          {editingExpense ? <Save size={16} /> : <Plus size={17} />}
          {busy ? "Saving..." : editingExpense ? "Save changes" : "Add expense"}
        </button>
      </div>
    </form>
  );
}
