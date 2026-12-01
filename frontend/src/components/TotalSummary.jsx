import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

const money = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 2
}).format(value);

export default function TotalSummary({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const count = expenses.length;
  const average = count ? total / count : 0;

  const cards = [
    { label: "Total spending", value: money(total), hint: "Across your records", icon: Wallet, tone: "mint" },
    { label: "Transactions", value: count.toString().padStart(2, "0"), hint: "Expenses recorded", icon: ArrowUpRight, tone: "lavender" },
    { label: "Average expense", value: money(average), hint: "Per transaction", icon: ArrowDownRight, tone: "peach" }
  ];

  return (
    <section className="summary-grid" aria-label="Spending summary">
      {cards.map(({ label, value, hint, icon: Icon, tone }) => (
        <article className="summary-card" key={label}>
          <div className={`summary-icon ${tone}`}><Icon size={19} /></div>
          <p className="summary-label">{label}</p>
          <h2>{value}</h2>
          <p className="summary-hint">{hint}</p>
        </article>
      ))}
    </section>
  );
}
