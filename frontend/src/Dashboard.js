import React, { useEffect, useState } from "react";
import API from "./api";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import ExpensePieChart from "./components/charts/ExpensePieChart";
import ExpenseBarChart from "./components/charts/ExpenseBarChart";

function Dashboard() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: ""
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
  }, [navigate]);

  const fetchExpenses = async () => {
    const res = await API.get("/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await API.put(`/expenses/${editingId}`, form);
      setEditingId(null);
    } else {
      await API.post("/expenses", form);
    }

    setForm({ title: "", amount: "", category: "", date: "" });
    fetchExpenses();
  };

  const handleDelete = async (id) => {
    await API.delete(`/expenses/${id}`);
    fetchExpenses();
  };

  // ✅ TOTAL (All expenses)
  const totalExpense = expenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  );

  // ✅ Group by month
  const groupedByMonth = expenses.reduce((acc, exp) => {
    const date = new Date(exp.date);
    const monthYear = date.toLocaleString("default", {
      month: "long",
      year: "numeric"
    });

    if (!acc[monthYear]) acc[monthYear] = [];
    acc[monthYear].push(exp);

    return acc;
  }, {});

  // ✅ Monthly totals for bottom chart
  const monthlyTotals = Object.keys(groupedByMonth).map((month) => ({
    month,
    amount: groupedByMonth[month].reduce(
      (sum, exp) => sum + Number(exp.amount),
      0
    )
  }));

  return (
    <>
      <Navbar />
      <div className="container mt-4">

        {/* TOTAL */}
        <div className="card shadow p-4 mb-4 bg-primary text-white">
          <h4>Total Expenses</h4>
          <h2>₹{totalExpense}</h2>
        </div>

        {/* FORM */}
        <div className="card shadow p-4 mb-4">
          <h4>{editingId ? "Edit Expense" : "Add Expense"}</h4>
          <form onSubmit={handleSubmit} className="row g-3">

            <div className="col-md-3">
              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <input
                type="number"
                name="amount"
                className="form-control"
                placeholder="Amount"
                value={form.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-3">
              <input
                type="text"
                name="category"
                className="form-control"
                placeholder="Category"
                value={form.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <input
                type="date"
                name="date"
                className="form-control"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-success w-100">
                {editingId ? "Update" : "Add"}
              </button>
            </div>

          </form>
        </div>

        {/* TABLE */}
        <div className="card shadow p-4 mb-4">
          <h4>All Expenses</h4>
          <table className="table table-striped mt-3">
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((exp) => (
                <tr key={exp._id}>
                  <td>{exp.title}</td>
                  <td>₹{exp.amount}</td>
                  <td>{exp.category}</td>
                  <td>{new Date(exp.date).toLocaleDateString("en-GB")}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => {
                        setForm({
                          title: exp.title,
                          amount: exp.amount,
                          category: exp.category,
                          date: exp.date.split("T")[0]
                        });
                        setEditingId(exp._id);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(exp._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ===== ALL PIE CHARTS TOGETHER ===== */}
{/* ===== ONE BIG CONTAINER FOR ALL PIE CHARTS ===== */}
<div className="card shadow p-4 mb-4">
  <h3 className="mb-4 text-center">Monthly Category Distribution</h3>

  <div className="row">
    {Object.keys(groupedByMonth)
      .sort((a, b) => new Date(a) - new Date(b)) // SORT MONTHS PROPERLY
      .map((month) => (
        <div key={month} className="col-md-4 mb-4 text-center">
          <h6>{month}</h6>
          <ExpensePieChart expenses={groupedByMonth[month]} />
        </div>
      ))}
  </div>
</div>

{/* ===== SINGLE BAR CHART BELOW ===== */}
<div className="card shadow p-4 mb-4">
  <h4 className="text-center">Monthly Expense Comparison</h4>
  <ExpenseBarChart expenses={expenses} />
</div>

      </div>
    </>
  );
}

export default Dashboard;