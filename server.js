const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let transactions = [
  { id: 1, type: "income", amount: 1200, category: "Salary" },
  { id: 2, type: "expense", amount: 200, category: "Groceries" },
];

app.get("/transactions", (req, res) => res.send(transactions));

app.post("/transactions", (req, res) => {
  const newT = { id: Date.now(), ...req.body };
  transactions.push(newT);
  res.send(newT);
});

app.delete("/transactions/:id", (req, res) => {
  transactions = transactions.filter(t => t.id !== Number(req.params.id));
  res.send({ success: true });
});

app.listen(4000, () => console.log("✅ Budget API running on port 4000"));
