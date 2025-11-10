import { useState, useEffect } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ type: "income", amount: "", category: "" });

  useEffect(() => {
    axios.get("http://localhost:4000/transactions").then(res => setTransactions(res.data));
  }, []);

  const addTransaction = async () => {
    const res = await axios.post("http://localhost:4000/transactions", form);
    setTransactions([...transactions, res.data]);
    setForm({ type: "income", amount: "", category: "" });
  };

  const deleteTransaction = async (id) => {
    await axios.delete(`http://localhost:4000/transactions/${id}`);
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + +b.amount, 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a, b) => a + +b.amount, 0);

  return (
    <div style={{ padding: 20 }}>
      <h1>💰 Budget Manager</h1>

      <div>
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <input placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
        <button onClick={addTransaction}>Add</button>
      </div>

      <h3>Balance: {income - expense} $</h3>

      <Pie data={{
        labels: ["Income", "Expense"],
        datasets: [{ data: [income, expense], backgroundColor: ["#4caf50", "#f44336"] }],
      }} />

      <ul>
        {transactions.map(t => (
          <li key={t.id}>
            {t.type.toUpperCase()} — {t.amount}$ ({t.category})
            <button onClick={() => deleteTransaction(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
