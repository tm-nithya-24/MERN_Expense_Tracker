import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownToLine, Bell, CircleHelp, LayoutDashboard, Plus, Search, Sparkles, WalletCards } from "lucide-react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseFilter from "./components/ExpenseFilter";
import ExpenseList from "./components/ExpenseList";
import TotalSummary from "./components/TotalSummary";
import { createExpense, deleteExpense, getErrorMessage, getExpenses, updateExpense } from "./services/expenseService";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [editingExpense, setEditingExpense] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadExpenses = async () => {
    try {
      setError("");
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadExpenses(); }, []);

  const filteredExpenses = useMemo(
    () => filter === "All" ? expenses : expenses.filter((item) => item.category === filter),
    [expenses, filter]
  );

  const handleSubmit = async (payload) => {
    try {
      setBusy(true);
      setError("");
      if (editingExpense) {
        await updateExpense(editingExpense._id, payload);
        setNotice("Your expense has been updated.");
      } else {
        await createExpense(payload);
        setNotice("Expense added successfully.");
      }
      setEditingExpense(null);
      await loadExpenses();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (expense) => {
    if (!window.confirm(`Delete "${expense.title}"? This action cannot be undone.`)) return;
    try {
      await deleteExpense(expense._id);
      setNotice("Expense deleted.");
      if (editingExpense?._id === expense._id) setEditingExpense(null);
      await loadExpenses();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const currentMonthTotal = expenses
    .filter((item) => {
      const date = new Date(item.date);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Spendly home">
          <span className="brand-symbol"><WalletCards size={22} /></span>
          <span>spendly<span className="brand-dot">.</span></span>
        </a>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          <a className="nav-link active" href="#overview"><LayoutDashboard size={18} /> Overview</a>
          <a className="nav-link" href="#transactions"><Activity size={18} /> Transactions</a>
          <a className="nav-link" href="#add-expense"><Plus size={18} /> Add expense</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="side-tip">
            <div className="tip-spark"><Sparkles size={17} /></div>
            <strong>Small steps, clear goals.</strong>
            <p>Keep track today. Feel more in control tomorrow.</p>
          </div>
          <a className="nav-link muted-link" href="mailto:support@spendly.app"><CircleHelp size={17} /> Help & support</a>
          <div className="profile-mini">
            <div className="avatar">Y</div>
            <div><strong>Your workspace</strong><span>Personal account</span></div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="topbar-right">
            <span className="today-label">{new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span>
            <button className="top-icon" aria-label="Search" onClick={() => document.getElementById("expense-search")?.focus()}><Search size={18} /></button>
            <button className="top-icon" aria-label="Notifications"><Bell size={18} /></button>
            <div className="avatar top-avatar">Y</div>
          </div>
        </header>

        <div className="page-content" id="overview">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span /> YOUR MONEY, IN FOCUS</div>
              <h1>Good things happen<br className="mobile-break" /> when you <span>keep track.</span></h1>
              <p className="welcome-copy">A calmer, clearer picture of where your money goes.</p>
            </div>
            <a href="#add-expense" className="button button-primary hero-button"><Plus size={17} /> New expense</a>
          </section>

          <section className="highlight-banner">
            <div className="banner-copy">
              <span className="banner-kicker">THIS MONTH AT A GLANCE</span>
              <h2>Make every rupee<br />count.</h2>
              <p>Your recorded spending this month is <strong>₹{currentMonthTotal.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>.</p>
            </div>
            <div className="banner-art" aria-hidden="true">
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
              <div className="art-card"><span>MONTHLY SPEND</span><strong>₹{currentMonthTotal.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</strong><div className="art-line"><i /></div><small>Stay mindful. Spend intentionally.</small></div>
              <div className="art-spark">✳</div>
            </div>
          </section>

          <TotalSummary expenses={expenses} />

          <section className="content-grid">
            <div className="panel add-panel" id="add-expense">
              <div className="panel-heading">
                <div><span className="section-kicker">YOUR RECORDS</span><h2>{editingExpense ? "Edit expense" : "Add an expense"}</h2></div>
                <span className="heading-icon"><Plus size={19} /></span>
              </div>
              <p className="panel-subtitle">Capture the details. The little things add up.</p>
              <ExpenseForm
                editingExpense={editingExpense}
                onSubmit={handleSubmit}
                onCancel={() => setEditingExpense(null)}
                busy={busy}
              />
            </div>

            <div className="panel insights-panel">
              <div className="panel-heading">
                <div><span className="section-kicker">A QUICK CHECK-IN</span><h2>Your overview</h2></div>
                <span className="heading-icon soft"><Activity size={19} /></span>
              </div>
              <div className="insight-total"><span>All-time recorded spend</span><strong>₹{total.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong></div>
              <div className="insight-divider" />
              <div className="insight-row"><span>Transactions logged</span><strong>{expenses.length}</strong></div>
              <div className="insight-row"><span>Categories used</span><strong>{new Set(expenses.map((item) => item.category)).size} / 4</strong></div>
              <div className="insight-note"><Sparkles size={16} /><span>Consistency beats perfection. Keep logging your spending.</span></div>
            </div>
          </section>

          <section className="panel transactions-panel" id="transactions">
            <div className="transactions-heading">
              <div><span className="section-kicker">THE FULL PICTURE</span><h2>Recent transactions <span className="count-badge">{filteredExpenses.length}</span></h2></div>
              <ExpenseFilter value={filter} onChange={setFilter} />
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {notice && <div className="alert alert-success">{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}

            <div className="table-labels">
              <span>DESCRIPTION</span><span>CATEGORY</span><span>DATE</span><span>AMOUNT</span><span>ACTIONS</span>
            </div>
            {loading ? <div className="loading-state"><span className="spinner" /> Loading your expenses...</div> :
              <ExpenseList expenses={filteredExpenses} onEdit={(item) => { setEditingExpense(item); document.getElementById("add-expense")?.scrollIntoView({ behavior: "smooth" }); }} onDelete={handleDelete} />}
          </section>

          <footer className="footer"><span>© {new Date().getFullYear()} Spendly</span><span>Built for a more mindful relationship with money.</span></footer>
        </div>
      </main>
    </div>
  );
}
